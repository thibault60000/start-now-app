import { Rocket } from "lucide-react";
import { cn } from "@/lib/utils";

export const Logo = () => {
  return (
    <h1
      className={cn(
        "flex items-center gap-2 whitespace-pre font-orbitron text-xl",
      )}
    >
      <Rocket className="text-orange-500" strokeWidth={2} />{" "}
      <span>
        Start <strong>Now </strong>
      </span>
    </h1>
  );
};
