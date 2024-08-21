import Globe from "@/components/magicui/globe";
import { cn } from "@/lib/utils";

export function GlobeLanding({
    className,
  }: {
    className?: string;
  }) {
  return (
    <div  className={cn(
        "relative flex h-full w-full items-center justify-center overflow-hidden rounded-lg border bg-background px-40 pb-40 pt-8 md:pb-60 md:shadow-xl",
        className,
      )}>

      <Globe className="top-0" />
      <div className="pointer-events-none absolute inset-0 h-full bg-[radial-gradient(circle_at_50%_200%,rgba(0,0,0,0.2),rgba(255,255,255,0))]" />
    </div>
  );
}
