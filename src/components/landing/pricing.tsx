import { ShoppingCart } from "lucide-react";
import { useAuthDrawer } from "@/app/hooks/use-auth-drawer";
import { NeonGradientCard } from "../magicui/neon-gradient-card";
import PulsatingButton from "../magicui/pulsating-button";

export const Pricing = () => {
  const { openDrawer } = useAuthDrawer();

  return (
    <NeonGradientCard
      className={
        "mx-auto my-32 flex w-full max-w-[95%] items-center  justify-center lg:w-fit"
      }
      neonColors={{
        firstColor: "#d97706",
        secondColor: "#f43f5e",
      }}
    >
      <div id="pricing">
        <div className="flex w-full flex-wrap items-center gap-2 !px-8 !pb-3 !pt-6 text-2xl font-bold lg:!px-20 lg:!pb-4 lg:!pt-10 ">
          <span>Full access </span>
          <span className="whitespace-nowrap rounded-full bg-amber-500 px-3 py-1">
            59.99 $
          </span>
        </div>
        <ul className=" flex flex-col gap-0 !px-8 !pb-6 text-[16px] lg:!px-20 lg:!pb-10 lg:!pt-6">
          <li>- NextJS boilerplate</li>
          <li> - Auth with multiple providers </li>
          <li> - Database and ORM</li>
          <li> - LemonSqueezy Subscription & Payment</li>
          <li> - Mailing</li>
          <li> - Best components libraries & icons</li>
          <li> - Access to documentation</li>
          <li> - CI / CD all included</li>
          <li> - Unit & E2E tests</li>
          <li> - Lifetime updates</li>
        </ul>

        <div className="w-full !px-8 !pb-6">
          <PulsatingButton
            onClick={openDrawer}
            pulseColor="#f59e0b"
            className="text-surface-600 mt-4 w-full rounded-lg bg-amber-500 p-3 text-[20px] hover:bg-amber-600"
          >
            <span className="flex w-full  items-center justify-center gap-3 font-medium">
              <ShoppingCart />
              <span>Buy Now</span>
            </span>
          </PulsatingButton>
        </div>
      </div>
    </NeonGradientCard>
  );
};
