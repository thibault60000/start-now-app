"use client";

import { CalendarIcon, FileTextIcon } from "@radix-ui/react-icons";
import { BellIcon, Share2Icon } from "lucide-react";

import { cn } from "@/lib/utils";
import {AnimatedBeamLanding} from "@/components/landing/animated-beam";
import {AnimatedListLanding} from "@/components/landing/animated-list";
import { BentoCard, BentoGrid } from "@/components/magicui/bento-grid";
import { features } from "./bento/features";


export function Bento() {
  return (
    <div className="p-16">
        <BentoGrid>
        {features.map((feature, idx) => (
            <BentoCard key={idx} {...feature} />
        ))}
        </BentoGrid>
    </div>
  );
}
