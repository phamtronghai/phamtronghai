"use client";

import { useCallback, useEffect, useId, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ProjectWindow } from "@/components/ui/project-window";
import { cn } from "@/lib/utils";

export function ProjectGallery({
  name,
  slides,
  fit,
  url,
  objectPosition,
}: {
  name: string;
  slides: string[];
  fit?: "cover" | "content";
  url?: string;
  objectPosition?: string;
}) {
  const labelId = useId();
  const [index, setIndex] = useState(0);
  const total = slides.length;
  const multi = total > 1;

  const go = useCallback(
    (dir: -1 | 1) => {
      setIndex((i) => (i + dir + total) % total);
    },
    [total],
  );

  useEffect(() => {
    if (!multi) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, multi]);

  if (total === 0) return null;

  const src = slides[index] ?? slides[0];

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-labelledby={labelId}
    >
      <p id={labelId} className="sr-only">
        Ảnh {name}, trang {index + 1} / {total}
      </p>

      <div className="relative">
        <ProjectWindow
          key={src}
          src={src}
          alt={`${name} — ảnh ${index + 1}`}
          url={index === 0 ? url : undefined}
          objectPosition={objectPosition}
          glow
          priority={index === 0}
          fit={fit}
          size="hero"
        />

        {multi && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Ảnh trước"
              className="absolute top-1/2 left-0 z-10 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-surface/90 text-bone shadow-float backdrop-blur transition-colors hover:border-ember/50 hover:text-ember sm:-translate-x-full sm:left-2"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Ảnh sau"
              className="absolute top-1/2 right-0 z-10 flex h-10 w-10 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-surface/90 text-bone shadow-float backdrop-blur transition-colors hover:border-ember/50 hover:text-ember sm:translate-x-full sm:right-2"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {multi && (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <div className="flex items-center gap-2" role="tablist" aria-label="Chọn ảnh">
            {slides.map((slide, i) => (
              <button
                key={slide}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Ảnh ${i + 1}`}
                onClick={() => setIndex(i)}
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  i === index
                    ? "w-6 bg-ember"
                    : "w-1.5 bg-field hover:bg-muted",
                )}
              />
            ))}
          </div>
          <span className="font-mono text-[0.65rem] tabular-nums text-muted">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </div>
      )}
    </div>
  );
}
