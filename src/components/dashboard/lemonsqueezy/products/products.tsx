import { syncOneTimePaymentProducts } from "@/lib/lemonsqueezy/sync";
import { db, products, type NewProduct } from "@/db/schema";
import { InfoMessage, NoProducts, Product } from "./product";

export async function Products() {
    // let allProducts: NewProduct[] = await db.select().from(products);

    let allProducts: NewProduct[] = await db.select().from(products);

    if (!allProducts.length) {
        allProducts = await syncOneTimePaymentProducts(); 
    }

    if (!allProducts.length) {
        return <NoProducts />;
    }

    const sortedPlans = allProducts.sort((a, b) => {
        if (
          a.sort === undefined ||
          a.sort === null ||
          b.sort === undefined ||
          b.sort === null
        ) {
          return 0;
        }
    
        return a.sort - b.sort;
      });

    return (<div>
    <h2 className='after:bg-surface-100 flex items-center after:ml-5 after:h-px after:grow after:content-[""]'>
      Products
    </h2>

    <div className="mb-5 mt-3 grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-5">
      {sortedPlans.map((product, index) => {
        return <Product key={`plan-${index}`} product={product} />;
      })}
    </div>

    {process.env.NODE_ENV === "development" && <InfoMessage />}
  </div>
    )
 }