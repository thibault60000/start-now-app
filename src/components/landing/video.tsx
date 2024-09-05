"use client";

import { motion } from "framer-motion";
import HeroVideoDialog from "@/components/magicui/hero-video-dialog";

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1 } },
};

export function Video() {
  return (
    <div className="relative mx-auto max-w-[95%] pb-14 pt-20 xl:max-w-[60%] 2xl:max-w-[50%]">
      <motion.div initial="hidden" animate="visible" variants={fadeIn}>
        <HeroVideoDialog
          className="block dark:hidden"
          animationStyle="top-in-bottom-out"
          videoSrc="https://www.youtube.com/embed/eVnBU77pt-A?si=TCQa5KMLubjd8__c"
          thumbnailSrc="/images/thumbnail.png"
          thumbnailAlt="Hero Video"
        />
        <HeroVideoDialog
          className="hidden dark:block"
          animationStyle="top-in-bottom-out"
          videoSrc="https://www.youtube.com/embed/eVnBU77pt-A?si=TCQa5KMLubjd8__c"
          thumbnailSrc="/images/thumbnail.png"
          thumbnailAlt="Hero Video"
        />
      </motion.div>
    </div>
  );
}
