"use client";

import { Mail, ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import WordPullUp from "@/components/magicui/word-pull-up";
import { useAuthDrawer } from "@/app/hooks/use-auth-drawer";
import ShimmerButton from "../magicui/shimmer-button";
import { DotPattern } from "../magicui/dot-pattern";
import { Button } from "../ui/button";

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1 } },
};

export function Hero() {
  const { openDrawer } = useAuthDrawer();

  return (
    <div
      id="hero"
      className="relative mt-24 flex h-[450px] w-full flex-col items-center justify-center overflow-hidden rounded-lg bg-background"
    >
      {/* Dot Pattern */}

      <motion.div initial="hidden" animate="visible" variants={fadeIn}>
        <DotPattern
          className={cn(
            "[mask-image:radial-gradient(450px_circle_at_center,white,transparent)]",
          )}
        />
      </motion.div>

      {/* Heading */}
      <WordPullUp
        className="text-4xl font-bold tracking-[-0.02em] text-black dark:text-white md:text-7xl md:leading-[5rem]"
        words="Next Generation %Starter% Boilerplate"
      />

      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        className="mt-8 flex flex-col  items-center justify-center gap-4"
      >
        <p className="z-10 rounded-xl border  bg-gray-100 px-3 py-0.5">
          <span className="text-sm text-slate-600">
            🚀Built with<span className="font-semibold"> Start Now</span>
          </span>
        </p>

        <div className="mt-2 flex flex-col items-center justify-center gap-4 sm:flex-row">
          {/* Shop Button */}
          <ShimmerButton
            onClick={openDrawer}
            className="shadow-2xl hover:border-orange-500"
          >
            <div className="flex items-center gap-4">
              <ShoppingCart />
              <span className="whitespace-pre-wrap text-center text-sm font-medium leading-none tracking-tight text-white dark:from-white dark:to-slate-900/10 lg:text-lg">
                Start Now
              </span>
            </div>
          </ShimmerButton>
          {/* NewsLetter */}
          <Button
            variant="outline"
            className="z-10 flex items-center gap-2 rounded-full p-7 text-base font-medium leading-none tracking-tight"
          >
            <Mail className="size-4" />
            Stay Informed
          </Button>
        </div>
      </motion.div>

      {/* Backdrop */}
      <div className="absolute bottom-0 left-0 h-20 w-full rounded-lg bg-gradient-to-b from-background/0 via-background/50 to-background md:h-28"></div>
    </div>
  );
}
