import { MagicCard } from "@/components/magicui/magic-card";

export const Pricing = () => {
  return (
    <div
      className={"mx-auto my-20 flex max-w-[80%] items-center justify-center"}
    >
      <MagicCard
        className="w-auto cursor-pointer flex-col items-center justify-center whitespace-nowrap px-16 py-10 text-4xl shadow-2xl"
        gradientColor={"#D9D9D955"}
      >
        <div className="text-2xl font-bold">
          Full access{" "}
          <span className="rounded-full bg-amber-500 px-3 py-1">59.99 $</span>
        </div>
        <ul className="mt-3 flex flex-col gap-1.5 text-[16px] ">
          <li>- NextJS boilerplate</li>
          <li> - Auth with multiple providers </li>
          <li> - Database and ORM</li>
          <li>- LemonSqueezy Subscription & Payment</li>
          <li>- Mailing</li>
          <li> - Beautiful components</li>
          <li>- Access to documentation</li>
          <li> - CI / CD all included</li>
          <li> - Unit & E2E tests</li>
          <li>- Lifetime updates</li>
        </ul>

        <button className="mt-4 w-full  rounded-lg bg-amber-500 px-4 py-1 text-[20px] hover:bg-amber-600">
          Buy Now
        </button>
      </MagicCard>
    </div>
  );
};
