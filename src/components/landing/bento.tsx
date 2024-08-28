"use client";

import { BentoCard, BentoGrid } from "@/components/magicui/bento-grid";
import { features } from "./bento/features";

export function Bento() {
  return (
    <div className="mx-auto max-w-[80%]">
      <BentoGrid>
        {features.map((feature, idx) => (
          <BentoCard key={idx} {...feature} />
        ))}
      </BentoGrid>
    </div>
  );
}
