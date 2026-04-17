import { cn } from "@/lib/cn";

/**
 * Iconoir icon wrapper.
 * Matches Monogram's `JKDTheme::icon()` output shape: a `<span class="iconoir iconoir-{name}">`.
 */
export function Icon({
  name,
  className,
  size = "md",
  "aria-label": ariaLabel,
}: {
  name: string;
  className?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  "aria-label"?: string;
}) {
  const sizeMap: Record<string, string> = {
    xs: "text-[14px]",
    sm: "text-[16px]",
    md: "text-[20px]",
    lg: "text-[24px]",
    xl: "text-[32px]",
  };
  return (
    <span
      className={cn("iconoir", `iconoir-${name}`, sizeMap[size], className)}
      aria-hidden={ariaLabel ? undefined : true}
      aria-label={ariaLabel}
      role={ariaLabel ? "img" : undefined}
    />
  );
}
