"use client";

import { motion, Variants } from "framer-motion";

import { cn } from "@/lib/utils";

interface WordPullUpProps {
  words: string;
  delayMultiple?: number;
  wrapperFramerProps?: Variants;
  framerProps?: Variants;
  className?: string;
}

export default function WordPullUp({
  words,
  wrapperFramerProps = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  },
  framerProps = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1 },
  },
  className,
}: WordPullUpProps) {
  return (
    <motion.h1
      variants={wrapperFramerProps}
      initial="hidden"
      animate="show"
      className={cn(
        "font-display text-center text-4xl font-bold leading-[5rem] tracking-[-0.02em] drop-shadow-sm",
        className,
      )}
    >
      {words.split(" ").map((word, i) => {
        const regex = /^%.*%$/;
        const colorized = word !== "" && regex.test(word);
        return colorized ? (
          // Colorized
          <motion.span
            key={i}
            variants={framerProps}
            className="bg-gradient-to-r from-rose-500 to-yellow-500 bg-clip-text px-2 text-transparent"
            style={{ display: "inline-block", paddingRight: "10px" }}
          >
            {word.replace(/%/g, "")}
          </motion.span>
        ) : (
          // Normal
          <motion.span
            key={i}
            variants={framerProps}
            style={{ display: "inline-block", paddingRight: "10px" }}
          >
            {word === "" ? <span>&nbsp;</span> : word}
          </motion.span>
        );
      })}
    </motion.h1>
  );
}
