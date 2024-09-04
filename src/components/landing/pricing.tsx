import { ShoppingCart } from "lucide-react";
import { MagicCard } from "@/components/magicui/magic-card";
import { useAuthDrawer } from "@/app/hooks/use-auth-drawer";

export const Pricing = () => {
  const { openDrawer } = useAuthDrawer();

  return (
    <div
      id="pricing"
      className={
        "mx-auto my-20 flex w-full max-w-[80%] items-center  justify-center lg:w-fit"
      }
    >
      <MagicCard
        className="w-full cursor-pointer flex-col items-center justify-center whitespace-nowrap text-4xl shadow-2xl"
        gradientColor={"#D9D9D955"}
      >
        <div className="w-full !px-8 !pb-3 !pt-6 text-2xl font-bold lg:!px-20 lg:!pb-4 lg:!pt-10 ">
          Full access{" "}
          <span className="rounded-full bg-amber-500 px-3 py-1">59.99 $</span>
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
          <button
            onClick={openDrawer}
            className="mt-4 flex w-full items-center justify-center gap-3 rounded-lg bg-amber-500 px-4 py-1 text-[20px] hover:bg-amber-600"
          >
            <ShoppingCart /> Buy Now
          </button>
        </div>
      </MagicCard>
    </div>
  );
};
