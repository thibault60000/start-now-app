"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import Marquee from "@/components/magicui/marquee";
import Image from "next/image";

const reviews = [
  {
    name: "NextJS",
    body: "The React hybrid static & server rendering Framework, TypeScript support.",
    img: "https://w7.pngwing.com/pngs/87/586/png-transparent-next-js-hd-logo.png",
  },
  {
    name: "Drizzle ORM",
    body: "A lightweight and performant TypeScript ORM with developer experience in mind.",
    img: "https://images.opencollective.com/drizzle-orm/9405e48/logo/256.png",
  },
  {
    name: "Typescript",
    body: "TypeScript extends JavaScript by adding types to the language.",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Typescript_logo_2020.svg/2048px-Typescript_logo_2020.svg.png",
  },
  {
    name: "Tailwind CSS",
    body: "A utility-first CSS framework for rapid UI development.",
    img: "https://w7.pngwing.com/pngs/293/485/png-transparent-tailwind-css-hd-logo.png",
  },
  {
    name: "Lemon Squeezy",
    body: "All-in-one plateform for running Saas Business. Payments and subscriptions made easy.",
    img: "https://assets-global.website-files.com/5ff319852fb4b1c3fc23719b/613c532cf12e2e117c290ac0_Logo%20Lemon%20Squeezy-min.png",
  },
  {
    name: "Auth.JS",
    body: "Free and open source authentication for your web apps.",
    img: "https://avatars.githubusercontent.com/u/67470890?s=280&v=4",
  },
  {
    name: "Neon Serverless Postgres",
    body: "Serverless open-source Postgres database alternative to AWS Aurora Postgres",
    img: "https://neon.tech/favicon/favicon-384x384.png",
  },
  {
    name: "ES Lint",
    body: "A pluggable and configurable linter tool for identifying and fixing problems in JavaScript code.",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/ESLint_logo.svg/1200px-ESLint_logo.svg.png",
  },
  {
    name: "Prettier",
    body: "Code formatter that supports various languages and integrates with most editors.",
    img: "https://w7.pngwing.com/pngs/164/151/png-transparent-prettier-hd-logo.png",
  },

  {
    name: "Sentry",
    body: "Application monitoring and error tracking software.",
    img: "https://cdn.icon-icons.com/icons2/2389/PNG/512/sentry_logo_icon_144898.png",
  },

  {
    name: "Checkly",
    body: "API & E2E monitoring for modern development teams. Prevent, find and fix issues before your customers do.",
    img: "https://opsmatters.com/sites/default/files/logos/checkly-thumb2.png",
  },

  {
    name: "Playwright",
    body: "Automate the Chromium, WebKit and Firefox E2E browsers tests.",
    img: "https://seeklogo.com/images/P/playwright-logo-22FA8B9E63-seeklogo.com.png",
  },

  {
    name: "Percy",
    body: "Visual testing and review platform for web development.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSL5ZarZyAsRKl9ifetsbPARsJJxQqBIIGM3Q&s",
  },
];

const firstRow = reviews.slice(0, reviews.length / 2);
const secondRow = reviews.slice(reviews.length / 2);

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1 } },
};

const ReviewCard = ({
  img,
  name,
  body,
}: {
  img: string;
  name: string;
  username?: string;
  body: string;
}) => {
  return (
    <figure
      className={cn(
        "relative w-64 cursor-pointer overflow-hidden rounded-xl border p-4",
        // light styles
        "border-gray-950/[.1] bg-gray-950/[.01] hover:bg-gray-950/[.05]",
        // dark styles
        "dark:border-gray-50/[.1] dark:bg-gray-50/[.10] dark:hover:bg-gray-50/[.15]",
      )}
    >
      <div className="flex flex-row items-center gap-2">
        <Image className="rounded-full" width="32" height="32" alt="" src={img} />
        <div className="flex flex-col">
          <figcaption className="text-sm font-medium dark:text-white">
            {name}
          </figcaption>
        </div>
      </div>
      <blockquote className="mt-2 text-sm">{body}</blockquote>
    </figure>
  );
};

export function Libraries() {
  return (
    <div className="relative flex h-[330px] w-full flex-col items-center justify-center overflow-hidden bg-background ">
      <motion.div initial="hidden" animate="visible" variants={fadeIn}>
        <Marquee pauseOnHover className="[--duration:20s]">
          {firstRow.map((review) => (
            <ReviewCard key={review.name} {...review} />
          ))}
        </Marquee>
        <Marquee reverse pauseOnHover className="[--duration:20s]">
          {secondRow.map((review) => (
            <ReviewCard key={review.name} {...review} />
          ))}
        </Marquee>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-white dark:from-background"></div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-white dark:from-background"></div>
      </motion.div>
    </div>
  );
}
