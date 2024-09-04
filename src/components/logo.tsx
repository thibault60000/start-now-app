import Image from "next/image";
import { cn } from "@/lib/utils";

export const Logo = () => {
  return (
    <h1
      className={cn(
        "flex items-center gap-2 whitespace-pre font-orbitron text-2xl",
      )}
    >
      <Image
        src="/images/logo1.png"
        alt="Logo"
        width={40}
        height={40}
        className="rotate-12"
      />
      <span>
        <span className="text-orange-500">Start</span> <strong>Now </strong>
      </span>
    </h1>
  );
};
