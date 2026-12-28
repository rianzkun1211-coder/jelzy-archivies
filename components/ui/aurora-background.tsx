"use client";

import React, { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface AuroraBackgroundProps extends React.HTMLProps<HTMLDivElement> {
  children: ReactNode;
  showRadialGradient?: boolean;
  fullPage?: boolean;
}

// Light mode pairs #B1BEF3 + #F3E6B1 ribbons over #faf9f6; dark mode layers glowing #B1BEF3 + #F3E6B1 over a #0E1230 -> #301B0E twilight base.
export function AuroraBackground({
  className,
  children,
  showRadialGradient = true,
  fullPage = false,
  ...props
}: AuroraBackgroundProps) {
  return (
    <div
      className={cn(
        "relative flex flex-col items-center justify-center text-foreground transition-colors",
        fullPage
          ? "min-h-screen justify-start bg-transparent"
          : "bg-[radial-gradient(120%_95%_at_12%_10%,rgba(177,190,243,0.34),transparent_58%),radial-gradient(115%_90%_at_88%_24%,rgba(243,230,177,0.42),transparent_60%),linear-gradient(180deg,#faf9f6_0%,#faf9f6_100%)] dark:bg-[linear-gradient(160deg,#0E1230_0%,#301B0E_52%,#0E1230_100%)]",
        className
      )}
      {...props}
    >
      <div
        className={cn(
          "pointer-events-none overflow-hidden",
          fullPage
            ? "fixed inset-0 z-0 [background-image:var(--aurora-light-canvas)] dark:[background-image:linear-gradient(145deg,#0E1230_0%,#1b1624_48%,#301B0E_100%)]"
            : "absolute inset-0"
        )}
        aria-hidden="true"
      >
        <div
          className={cn(
            `aurora-layer
            [--dark-aurora:repeating-linear-gradient(100deg,rgba(177,190,243,0.24)_10%,rgba(177,190,243,0.14)_15%,rgba(243,230,177,0.22)_21%,rgba(243,230,177,0.13)_27%,rgba(177,190,243,0.24)_33%)]
            [--dark-base:repeating-linear-gradient(100deg,#0E1230_0%,#0E1230_7%,transparent_10%,transparent_13%,#301B0E_17%)]
            [background-image:var(--light-base),var(--soft-aurora)]
            dark:[background-image:var(--dark-base),var(--dark-aurora)]
            [background-size:260%,_190%]
            [background-position:50%_50%,50%_50%]
            filter blur-[22px]
            after:content-[""] after:absolute after:inset-0
            after:[background-image:var(--light-base),var(--soft-aurora)]
            after:dark:[background-image:var(--dark-base),var(--dark-aurora)]
            after:[background-size:190%,_100%]
            after:animate-aurora after:[background-attachment:fixed]
            after:mix-blend-normal after:opacity-75 dark:after:mix-blend-soft-light dark:after:opacity-100
            absolute -inset-[10px] opacity-90 dark:opacity-85 will-change-transform`,
            showRadialGradient &&
              (fullPage
                ? "[mask-image:radial-gradient(ellipse_115%_95%_at_50%_45%,black_58%,transparent_100%)] dark:[mask-image:radial-gradient(ellipse_at_55%_32%,black_30%,transparent_88%)]"
                : "[mask-image:radial-gradient(ellipse_at_60%_22%,black_18%,transparent_76%)]")
          )}
        />
      </div>
      {fullPage ? (
        <div className="relative z-10 flex w-full flex-1 flex-col">
          {children}
        </div>
      ) : (
        children
      )}
    </div>
  );
}
