import Image from "next/image";
import { cn } from "@/lib/utils";

// Portrait App Store frames (~9:19): constrain width so phones read at a
// consistent size; height follows aspect (with a soft max-h safety).
const CONTENT_SIZE = {
  card: "max-w-[11.5rem] max-h-[min(50vh,22rem)]",
  feature: "max-w-[13rem] max-h-[min(52vh,24rem)] lg:max-w-[14.5rem] lg:max-h-[min(60vh,28rem)]",
  hero: "max-w-[16rem] max-h-[min(70vh,34rem)] sm:max-w-[18rem] sm:max-h-[min(72vh,38rem)]",
} as const;

// a floating macOS/ScreenStudio-style window: traffic lights + url bar, deep
// soft shadow, optional ember pedestal glow so the shot reads as a hero object.
export function ProjectWindow({
  src,
  alt,
  url,
  className,
  priority,
  glow,
  objectPosition = "object-top",
  fit = "cover",
  size = "feature",
}: {
  src?: string;
  alt: string;
  url?: string;
  className?: string;
  priority?: boolean;
  glow?: boolean;
  objectPosition?: string;
  fit?: "cover" | "content";
  /** Display budget for portrait App Store frames when fit="content". */
  size?: keyof typeof CONTENT_SIZE;
}) {
  const content = fit === "content";

  return (
    <div className={cn("relative", content && "mx-auto w-fit max-w-full", className)}>
      {glow && (
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-8 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-ember/20 via-ember/5 to-transparent blur-3xl"
        />
      )}
      <div
        className={cn(
          "overflow-hidden rounded-xl border border-line bg-surface shadow-float",
          content && "w-fit max-w-full",
        )}
      >
        <div className="flex items-center gap-1.5 border-b border-line bg-ink/50 px-3.5 py-2.5">
          <span aria-hidden className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-dot-inactive" />
            <span className="h-2.5 w-2.5 rounded-full bg-dot-inactive" />
            <span className="h-2.5 w-2.5 rounded-full bg-dot-inactive" />
          </span>
          {url && (
            <span className="ml-3 truncate font-mono text-[0.65rem] text-muted">
              {url.replace(/^https?:\/\//, "")}
            </span>
          )}
        </div>
        <div
          className={cn(
            "relative overflow-hidden",
            !content && "aspect-[16/10]",
            content && "bg-ink",
          )}
        >
          {src && content ? (
            // App Store portrait frames (~9:19): full shot, chrome hugs phone width
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={src}
              alt={alt}
              className={cn(
                "block h-auto w-full object-contain",
                CONTENT_SIZE[size],
              )}
            />
          ) : src ? (
            <Image
              src={src}
              alt={alt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              priority={priority}
              className={cn(
                "object-cover transition-transform duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]",
                objectPosition
              )}
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-ink px-6 text-center font-mono text-xs text-muted">
              {alt}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
