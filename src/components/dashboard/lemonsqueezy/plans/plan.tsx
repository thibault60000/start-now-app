import { type NewPlan } from "@/db/schema";
import { cn, formatPrice } from "@/lib/utils";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Section } from "../../section";
import { SignupButton } from "./signup-button";

export function Plan({
  plan,
  currentPlan,
  isChangingPlans = false,
}: {
  plan: NewPlan;
  currentPlan?: NewPlan;
  isChangingPlans?: boolean;
}) {
  const { description, id, productName, interval, name, price } = plan;
  const isCurrent = id && currentPlan?.id === id;

  return (
    <Section
      className={cn(
        "not-prose border-gray-200 bg-gray-200",
        isCurrent && "border border-orange-500",
      )}
    >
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
        <div className={cn(isCurrent && "opacity-60")}>
          <span className="text-surface-900 mr-0.5 text-xl">
            {formatPrice(price)}
          </span>
          {!plan.isUsageBased && interval ? ` per ${interval}` : null}
          {plan.isUsageBased && interval ? ` /unit per ${interval}` : null}
        </div>

        <SignupButton
          className="w-full"
          plan={plan}
          isChangingPlans={isChangingPlans}
          currentPlan={currentPlan}
        />
      </Section.Item>
    </Section>
  );
}

export function NoPlans() {
  return (
    <section className="prose mt-[10vw] flex flex-col items-center justify-center">
      <p className="max-w-prose text-balance text-center leading-6 text-gray-500">
        There are no plans available at the moment.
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
        </a>{" "}
        on how to do test payments with Lemon Squeezy.
      </AlertDescription>
    </Alert>
  );
}
