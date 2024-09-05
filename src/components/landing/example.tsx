"use client";

import { motion } from "framer-motion";
import ShineBorder from "../magicui/shine-border";

export const Example = () => {
  const fadeIn = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 2 } },
  };

  return (
    <div id="example" className="mx-auto my-20 max-w-[95%]">
      <motion.div initial="hidden" animate="visible" variants={fadeIn}>
        <ShineBorder
          className="relative z-10 flex h-[500px] w-full flex-col items-center justify-center overflow-hidden rounded-lg border bg-background md:shadow-xl"
          color={["#A07CFE", "#FE8FB5", "#FFBE7B"]}
        >
          <span className="pointer-events-none whitespace-pre-wrap bg-gradient-to-b from-black to-gray-300/80 bg-clip-text p-8 text-center text-7xl font-semibold leading-none text-transparent dark:from-white dark:to-slate-900/10">
            One product,{" "}
            <span className="animate-pulse text-orange-400">one payment,</span>{" "}
            and free updates
          </span>
        </ShineBorder>
      </motion.div>
    </div>
  );
};
