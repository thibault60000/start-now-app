import Meteors from "@/components/magicui/meteors";
import WordPullUp from "@/components/magicui/word-pull-up";
import GradualSpacing from "../magicui/gradual-spacing";
import SparklesText from "../magicui/sparkles-text";
import AnimatedGradientText from "../magicui/animated-gradient-text";
import { cn } from "@/lib/utils";
import { ArrowRightIcon, ChevronRightIcon } from "@radix-ui/react-icons";
import AnimatedShinyText from "../magicui/animated-shiny-text";
import ShinyButton from "../magicui/shiny-button";

export function Hero() {
  return (
    <div className="relative mt-24 flex h-[400px] w-full flex-col items-center justify-center overflow-hidden rounded-lg bg-background">
      <WordPullUp
        className="text-4xl font-bold tracking-[-0.02em] text-black dark:text-white md:text-7xl md:leading-[5rem]"
        words="Next Generation %Starter% Template"
      />
      {/* Backdrop */}
      <div className="absolute bottom-0 left-0 h-20 w-full rounded-lg bg-gradient-to-b from-background/0 via-background/50 to-background md:h-28"></div>
    </div>
  );
}
