import { syncOneTimePaymentProducts } from "@/lib/lemonsqueezy/sync";
import { db, products, type NewProduct } from "@/db/schema";
import { InfoMessage, NoProducts, Product } from "./product";
import { getUserOrder } from "@/lib/lemonsqueezy";

export async function Products() {
    let allProducts: NewProduct[] = await db.select().from(products);
    console.log("allProducts,", allProducts);

    const userOrder = await getUserOrder();

    console.log("userOrder", userOrder);

    if (userOrder) {
      const hasValidOrder = userOrder.status !== 'unpaid' && userOrder.status !== 'cancelled'
      
      if (!hasValidOrder) {
        return null
      }
    }

    if (!allProducts.length) {
        allProducts = await syncOneTimePaymentProducts(); 
    }

    if (!allProducts.length) {
        return <NoProducts />;
    }


    return (<div>
    <h2 className='after:bg-surface-100 flex items-center after:ml-5 after:h-px after:grow after:content-[""]'>
      Product
    </h2>

    <div className="mb-5 mt-3 grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-5">
      {allProducts.map((product, index) => {
        return <Product key={`product-${index}`} product={product} />;
      })}
    </div>

    {process.env.NODE_ENV === "development" && <InfoMessage />}
  </div>
    )
 }