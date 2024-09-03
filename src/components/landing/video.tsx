"use client";

import { motion } from "framer-motion";
import HeroVideoDialog from "@/components/magicui/hero-video-dialog";

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1 } },
};

export function Video() {
  return (
    <div className="relative mx-auto max-w-[80%] py-20">
      <motion.div initial="hidden" animate="visible" variants={fadeIn}>
        <HeroVideoDialog
          className="block dark:hidden"
          animationStyle="top-in-bottom-out"
          videoSrc="https://youtu.be/DrxiNfbr63s?si=2V7qm4QYC_tMa51Q"
          thumbnailSrc="https://i3.ytimg.com/vi/wcFSb5EMiI0/maxresdefault.jpg"
          thumbnailAlt="Hero Video"
        />
        <HeroVideoDialog
          className="hidden dark:block"
          animationStyle="top-in-bottom-out"
          videoSrc="https://youtu.be/DrxiNfbr63s?si=2V7qm4QYC_tMa51Q"
          thumbnailSrc="https://i3.ytimg.com/vi/wcFSb5EMiI0/maxresdefault.jpg"
          thumbnailAlt="Hero Video"
        />
      </motion.div>
    </div>
  );
}
