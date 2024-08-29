"use client";

import React, { forwardRef, useRef } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { AnimatedBeam } from "@/components/magicui/animated-beam";

const Circle = forwardRef<
  HTMLDivElement,
  { className?: string; children?: React.ReactNode }
>(({ className, children }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "z-10 flex size-12 items-center justify-center rounded-full border-2 border-border bg-white p-3 shadow-[0_0_20px_-12px_rgba(0,0,0,0.8)]",
        className,
      )}
    >
      {children}
    </div>
  );
});

Circle.displayName = "Circle";

export function AnimatedBeamLanding({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const div1Ref = useRef<HTMLDivElement>(null);
  const div2Ref = useRef<HTMLDivElement>(null);
  const div3Ref = useRef<HTMLDivElement>(null);
  const div4Ref = useRef<HTMLDivElement>(null);
  const div5Ref = useRef<HTMLDivElement>(null);
  const div6Ref = useRef<HTMLDivElement>(null);
  const div7Ref = useRef<HTMLDivElement>(null);

  return (
    <div
      className={cn(
        "relative flex h-[500px] w-full items-center justify-center overflow-hidden rounded-lg border bg-background p-10 md:shadow-xl",
        className,
      )}
      ref={containerRef}
    >
      <div className="flex size-full max-w-lg flex-row items-stretch justify-between gap-10">
        <div className="flex flex-col justify-center gap-2">
          <Circle ref={div1Ref}>
            <Icons.checkly />
          </Circle>
          <Circle ref={div2Ref}>
            <Icons.playwright />
          </Circle>
          <Circle ref={div5Ref}>
            <Icons.jest />
          </Circle>
          <Circle ref={div3Ref}>
            <Icons.percy />
          </Circle>
        </div>
        <div className="flex flex-col justify-center">
          <Circle ref={div6Ref} className="size-16">
            <Icons.github />
          </Circle>
        </div>
        <div className="flex flex-col justify-center">
          <Circle ref={div7Ref}>
            <Icons.vercel />
          </Circle>
        </div>
      </div>

      <AnimatedBeam
        containerRef={containerRef}
        fromRef={div1Ref}
        toRef={div6Ref}
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={div2Ref}
        toRef={div6Ref}
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={div3Ref}
        toRef={div6Ref}
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={div4Ref}
        toRef={div6Ref}
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={div5Ref}
        toRef={div6Ref}
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={div6Ref}
        toRef={div7Ref}
      />
    </div>
  );
}

const Icons = {
  checkly: () => (
    <Image
      src="/images/checkly.png"
      alt="Checkly"
      width={32}
      height={32}
    />
  ),
  playwright: () => (
    <Image
      src="/images/playwright.png"
      alt="Playwright"
       width={32}
      height={32}
    />
  ),
  percy: () => (
    <Image
      src="/images/percy.png"
      alt="Percy"
       width={32}
      height={32}
    />
  ),
  github: () => (
    <Image
      src="/images/github.png"
      alt="Checkly"
       width={32}
      height={32}
    />
  ),
  jest: () => (
    <Image
      src="/images/jest.png"
      alt="Jest"
       width={32}
      height={32}
    />
  ),
  nextjs: () => (
    <Image
      src="/images/nextjs.png"
      alt="Nextjs"
       width={32}
      height={32}
    />
  ),
  vercel: () => (
    <Image
      src="/images/vercel.png"
      alt="Vercel"
       width={32}
      height={32}
    />
  ),
};
