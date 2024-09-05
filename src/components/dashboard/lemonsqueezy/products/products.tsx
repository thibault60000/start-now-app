import { ExclamationTriangleIcon } from "@radix-ui/react-icons";
import { syncOneTimePaymentProducts } from "@/lib/lemonsqueezy/sync";
import { db, type NewOrder, products, type NewProduct } from "@/db/schema";
import { getUserOrder } from "@/lib/lemonsqueezy";
import { InfoMessage, NoProducts, Product } from "./product";

export async function Products() {
  const userOrder: NewOrder | null = await getUserOrder();
  let allProducts: NewProduct[] = await db.select().from(products);

  if (userOrder) {
    const hasValidOrder =
      userOrder.status !== "unpaid" && userOrder.status !== "cancelled";

    if (!hasValidOrder) {
      return null;
    }
  }

  if (!allProducts.length) {
    allProducts = await syncOneTimePaymentProducts();
  }

  if (!allProducts.length) {
    return <NoProducts />;
  }

  return (
    <div>
      {!userOrder && (
        <p className="not-prose mb-2 flex items-center gap-2">
          <ExclamationTriangleIcon />{" "}
          <span>
            It appears that you do not have any order. Please choose a product
            to continue
          </span>
        </p>
      )}
      <h2 className="rounded-lg bg-orange-500 p-2 text-center text-2xl font-semibold text-white">
        Product
      </h2>

      <div className="mb-5 mt-3 grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-5">
        {allProducts.map((product, index) => {
          return <Product key={`product-${index}`} product={product} />;
        })}
      </div>

      {process.env.NODE_ENV === "development" && <InfoMessage />}
    </div>
  );
}
