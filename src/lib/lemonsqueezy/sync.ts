"use server";

import {
  getProduct,
  listPrices,
  listProducts,
  type Product,
  type Variant,
} from "@lemonsqueezy/lemonsqueezy.js";
import { db, plans, type NewPlan, NewProduct, products } from "@/db/schema";
import { configureLemonSqueezy } from "@/config/lemonsqueezy";

  
export async function syncOneTimePaymentProducts() {
  configureLemonSqueezy();

  const productsList: NewProduct[] = await db.select().from(products);

  // Helper function to add a product to the productsList array and sync it with the database.
  async function _addProduct(product: NewProduct) {
    console.log(`Syncing product "${product.productName}" with the database...`);

    // Sync the product with the plan in the database.
    await db
      .insert(products)
      .values(product)
      .onConflictDoUpdate({ target: products.productId, set: product });

    console.log(`${product.productName} synced with the database...`);

    productsList.push(product);
  }

  try {
    const response = await listProducts({
      filter: { storeId: process.env.LEMONSQUEEZY_STORE_ID }
    });

    const allProducts: Product['data'][] | undefined = response.data?.data 

    if(!allProducts?.length) return []
    
    const oneTimePaymentProducts = allProducts.filter((p: Product['data']) => {
      const hasPrice = typeof p.attributes?.price === 'number';
      const isSubscription = p.attributes?.from_price !== null && p.attributes?.to_price !== null;
      const isPublished = p.attributes?.status === 'published'
      return hasPrice && !isSubscription && isPublished
    });

    if(!oneTimePaymentProducts?.length) return []

    for(const p of oneTimePaymentProducts) {
      const productAttributes = p.attributes

     const newProduct = {
          productId: Number(p.id),
          productName: productAttributes.name,
          description: productAttributes.description,
          price: String(productAttributes.price)
     }
    
     console.log("newProduct", newProduct);

      // Push Product
        await _addProduct(newProduct);
    }
    return productsList;
  } catch (error) {
    console.error('Erreur lors de la récupération des produits:', error);
    return [];
  }
}

/**
 * This action will sync the product variants from Lemon Squeezy with the
 * Plans database model. It will only sync the 'subscription' variants.
 */
export async function syncPlans() {
  configureLemonSqueezy();

  // Fetch all the variants from the database.
  const productVariants: NewPlan[] = await db.select().from(plans);

  // Helper function to add a variant to the productVariants array and sync it with the database.
  async function _addVariant(variant: NewPlan) {
    console.log(`Syncing variant ${variant.name} with the database...`);

    // Sync the variant with the plan in the database.
    await db
      .insert(plans)
      .values(variant)
      .onConflictDoUpdate({ target: plans.variantId, set: variant });

    console.log(`${variant.name} synced with the database...`);

    productVariants.push(variant);
  }

  // Fetch products from the Lemon Squeezy store.
  const products = await listProducts({
    filter: { storeId: process.env.LEMONSQUEEZY_STORE_ID },
    include: ["variants"],
  });

  // Loop through all the variants.
  const allVariants = products.data?.included as Variant["data"][] | undefined;

  // for...of supports asynchronous operations, unlike forEach.
  if (allVariants) {
    for (const v of allVariants) {
      const variant = v.attributes;

      // Skip draft variants or if there's more than one variant, skip the default
      // variant. See https://docs.lemonsqueezy.com/api/variants
      if (
        variant.status === "draft" ||
        (allVariants.length !== 1 && variant.status === "pending")
      ) {
        // `return` exits the function entirely, not just the current iteration.
        continue;
      }

      // Fetch the Product name.
      const productName =
        (await getProduct(variant.product_id)).data?.data.attributes.name ?? "";

      // Fetch the Price object.
      const variantPriceObject = await listPrices({
        filter: {
          variantId: v.id,
        },
      });

      const currentPriceObj = variantPriceObject.data?.data.at(0);
      const isUsageBased =
        currentPriceObj?.attributes.usage_aggregation !== null;
      const interval = currentPriceObj?.attributes.renewal_interval_unit;
      const intervalCount =
        currentPriceObj?.attributes.renewal_interval_quantity;
      const trialInterval = currentPriceObj?.attributes.trial_interval_unit;
      const trialIntervalCount =
        currentPriceObj?.attributes.trial_interval_quantity;

      const price = isUsageBased
        ? currentPriceObj?.attributes.unit_price_decimal
        : currentPriceObj.attributes.unit_price;

      const priceString = price !== null ? price?.toString() ?? "" : "";

      const isSubscription =
        currentPriceObj?.attributes.category === "subscription";

      // If not a subscription, skip it.
      if (!isSubscription) {
        continue;
      }

      await _addVariant({
        name: variant.name,
        description: variant.description,
        price: priceString,
        interval,
        intervalCount,
        isUsageBased,
        productId: variant.product_id,
        productName,
        variantId: parseInt(v.id) as unknown as number,
        trialInterval,
        trialIntervalCount,
        sort: variant.sort,
      });
    }
  }

  return productVariants;
}
