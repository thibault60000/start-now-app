import { type NewProduct } from "@/db/schema";
import { formatPrice } from "@/lib/utils";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Section } from "../../section";
import { BuyProductButton } from "./buy-button";

export function Product({ product }: { product: NewProduct }) {
  const { description, productName, name, price } = product;

  return (
    <Section className="not-prose border-gray-200 bg-gray-200">
      <Section.Item className="flex-col items-start gap-2">
        <header className="flex w-full items-center justify-between">
          {name ? (
            <h2 className="text-surface-900 py-5 text-center text-lg font-medium leading-5">
              {productName} ({name})
            </h2>
          ) : null}
        </header>
        {description ? (
          <div
            className="text-justify"
            dangerouslySetInnerHTML={{
              // Ideally sanitize the description first
              __html: description,
            }}
          />
        ) : null}
      </Section.Item>

      <Section.Item className="h-full flex-col items-start justify-end">
        <div>
          <span className="text-surface-900 mr-0.5 text-xl">
            {formatPrice(price)}
          </span>
        </div>

        <BuyProductButton
          className="w-full"
          product={product}
        ></BuyProductButton>
      </Section.Item>
    </Section>
  );
}

export function NoProducts() {
  return (
    <section className="prose mt-[10vw] flex flex-col items-center justify-center">
      <p className="max-w-prose text-balance text-center leading-6 text-gray-500">
        There are no product available at the moment.
      </p>
    </section>
  );
}

export function InfoMessage() {
  return (
    <Alert className="not-prose mt-2">
      <AlertTitle>Follow</AlertTitle>

      <AlertDescription>
        <a
          href="https://docs.lemonsqueezy.com/guides/developer-guide/testing-going-live#testing-the-checkout"
          target="_blank"
          className="text-gray-900 underline hover:text-primary"
        >
          these instructions
        </a>
        on how to do test payments with Lemon Squeezy.
      </AlertDescription>
    </Alert>
  );
}
