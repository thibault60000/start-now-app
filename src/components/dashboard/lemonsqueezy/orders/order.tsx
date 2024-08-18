import { eq } from "drizzle-orm";
import { type NewOrder, db, products } from "@/db/schema";
import { formatPrice } from "@/lib/utils";
import { Section } from "../../section";

export async function Order({ order }: { order: NewOrder }) {
  const { productId } = order;
  const product = await db
    .select()
    .from(products)
    .where(eq(products.id, productId))
    .then((res) => res[0]);

  if (!product.id) {
    return null;
  }

  const { productName, name, description, price } = product;

  return (
    <Section className="not-prose">
      <Section.Item className="flex-col items-start gap-2">
        <header className="flex w-full items-center justify-between">
          {productName ? (
            <h2 className="text-surface-900 text-lg">
              {productName} ({name})
            </h2>
          ) : null}
        </header>
        {description ? (
          <div
            dangerouslySetInnerHTML={{
              // Ideally sanitize the description first
              __html: description,
            }}
          />
        ) : null}
      </Section.Item>

      <Section.Item className="flex-col items-start">
        <div>
          <span className="text-surface-900 mr-0.5 text-xl">
            {formatPrice(price)}
          </span>
        </div>
      </Section.Item>
    </Section>
  );
}

export function NoOrder() {
  return (
    <section className="prose mt-[10vw] flex flex-col items-center justify-center">
      <p className="max-w-prose text-balance text-center leading-6 text-gray-500">
        There are no order available at the moment.
      </p>
    </section>
  );
}
