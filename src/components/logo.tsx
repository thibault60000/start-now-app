import Image from "next/image";
import { cn } from "@/lib/utils";

export const Logo = () => {
  return (
    <h1
      className={cn(
        "flex items-center gap-2 whitespace-pre font-orbitron text-xl",
      )}
    >
      <Image src="/images/logo1.png" alt="Logo" width={40} height={40} />
      <span>
        Start <strong>Now </strong>
      </span>
    </h1>
  );
};
