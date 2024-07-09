import { type NewPlan } from "@/db/schema";
import { cn, formatPrice } from "@/lib/utils";
import { Section } from "../../section";
import { SignupButton } from "./signup-button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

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
    <Section className={cn("not-prose", isCurrent && "bg-surface-50/40")}>
      <Section.Item className="flex-col items-start gap-2">
        <header className="flex w-full items-center justify-between">
          {name ? (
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
      <span className="bg-wg-red-50/70 flex size-24 items-center justify-center rounded-full">
        {/* Search X icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          className="lucide lucide-search-x"
        >
          <path d="m13.5 8.5-5 5" />
          <path d="m8.5 8.5 5 5" />
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
      </span>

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
        </a>
        on how to do test payments with Lemon Squeezy.
      </AlertDescription>
    </Alert>
  );
}
