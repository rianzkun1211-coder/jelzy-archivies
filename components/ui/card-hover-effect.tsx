"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { Expand, Image as ImageIcon, X } from "lucide-react";
import { cn, toCssAspectRatio } from "@/lib/utils";
import type { ArtworkItem } from "@/data/profile";

/**
 * Aceternity-style Card Hover Effect with arbitrary aspect-ratio placeholders.
 * Cards with an image open a full-size lightbox when clicked.
 */
export function HoverEffect({
  items,
  className,
}: {
  items: ArtworkItem[];
  className?: string;
}) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const pillId = useId();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const selectedItem =
    selectedIndex === null ? null : (items[selectedIndex] ?? null);

  useEffect(() => {
    if (!selectedItem?.image) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedIndex(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedItem]);

  return (
    <>
      <div
        className={cn(
          "grid grid-cols-1 items-start gap-3 md:grid-cols-3",
          className
        )}
      >
        {items.map((item, idx) => {
          const cardContent = (
            <>
              <AnimatePresence>
                {hoveredIndex === idx && (
                  <motion.span
                    className="absolute inset-0 block h-full w-full rounded-3xl bg-stone-200/60 dark:bg-zinc-800/70"
                    layoutId={`hoverPill-${pillId}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1, transition: { duration: 0.2 } }}
                    exit={{ opacity: 0, transition: { duration: 0.18, delay: 0.06 } }}
                  />
                )}
              </AnimatePresence>

              <div className="relative z-10 overflow-hidden rounded-2xl border border-stone-200/80 bg-white/85 p-3 transition-colors duration-200 group-hover:border-stone-300/80 dark:border-zinc-800 dark:bg-zinc-900/80 dark:group-hover:border-zinc-700">
                {item.image ? (
                  <div
                    style={{ aspectRatio: toCssAspectRatio(item.aspectRatio) }}
                    className="relative w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#B1BEF3]/20 via-stone-50 to-[#F3E6B1]/25 dark:from-[#0E1230]/65 dark:via-zinc-900 dark:to-[#301B0E]/65"
                  >
                    <Image
                      src={item.image}
                      alt={item.imageAlt ?? item.title ?? "Artwork"}
                      fill
                      sizes="(max-width: 767px) 100vw, 320px"
                      style={{
                        objectFit: item.imageFit ?? "cover",
                        objectPosition: item.imagePosition ?? "center",
                      }}
                    />
                    <span className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/50 bg-[#0E1230]/70 text-[#F3E6B1] opacity-0 shadow-lg backdrop-blur-sm transition-all duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                      <Expand className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                ) : (
                  <div
                    style={{ aspectRatio: toCssAspectRatio(item.aspectRatio) }}
                    className="flex w-full flex-col items-center justify-center gap-2 overflow-hidden rounded-xl border border-dashed border-stone-300 bg-gradient-to-br from-[#B1BEF3]/20 via-stone-50 to-[#F3E6B1]/25 text-stone-600 dark:border-[#B1BEF3]/25 dark:from-[#0E1230]/65 dark:via-[#1b1624]/65 dark:to-[#301B0E]/65 dark:text-zinc-300"
                  >
                    <ImageIcon className="h-7 w-7 stroke-[1.5]" aria-hidden="true" />
                    {item.credit && (
                      <span className="font-mono text-xs">{item.credit}</span>
                    )}
                  </div>
                )}
                {item.title && (
                  <div className="px-1 pt-3 pb-1">
                    <h3 className="text-sm font-medium text-stone-800 dark:text-zinc-200">
                      {item.title}
                    </h3>
                  </div>
                )}
              </div>
            </>
          );

          const sharedProps = {
            className:
              "group relative block w-full cursor-pointer p-2 text-left focus-visible:outline-none",
            onMouseEnter: () => setHoveredIndex(idx),
            onMouseLeave: () => setHoveredIndex(null),
            onFocus: () => setHoveredIndex(idx),
            onBlur: () => setHoveredIndex(null),
          };

          return item.image ? (
            <button
              key={item.title ?? `placeholder-${idx}`}
              type="button"
              aria-label={`View ${item.title ?? "artwork"} full size`}
              onClick={() => setSelectedIndex(idx)}
              {...sharedProps}
            >
              {cardContent}
            </button>
          ) : (
            <a
              key={item.title ?? `placeholder-${idx}`}
              href={item.href ?? "#"}
              aria-label={
                item.title ?? item.credit ?? `Commission slot ${idx + 1} placeholder`
              }
              {...sharedProps}
            >
              {cardContent}
            </a>
          );
        })}
      </div>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {selectedItem?.image && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#070a1f]/85 p-4 backdrop-blur-md sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedItem.title ?? "Artwork"} full size`}
          >
            <motion.figure
              className="relative flex max-h-full w-full max-w-5xl flex-col items-center"
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 8 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close full-size artwork"
                onClick={() => setSelectedIndex(null)}
                className="absolute -top-2 right-0 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#0E1230]/80 text-[#F3E6B1] shadow-lg backdrop-blur-sm transition-colors hover:bg-[#19204d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3E6B1] sm:-right-2"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="relative h-[min(78dvh,900px)] w-full overflow-hidden rounded-3xl border border-white/15 bg-[#0E1230]/60 shadow-2xl">
                <Image
                  src={selectedItem.image}
                  alt={selectedItem.imageAlt ?? selectedItem.title ?? "Artwork"}
                  fill
                  sizes="100vw"
                  className="object-contain"
                  priority
                />
              </div>

              {selectedItem.title && (
                <figcaption className="pt-4 text-center text-sm font-medium text-zinc-100">
                  {selectedItem.title}
                </figcaption>
              )}
            </motion.figure>
          </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
