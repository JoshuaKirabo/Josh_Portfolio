import Link from "next/link";
import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "accent" | "dark" | "outline" | "simple";
type Size = "sm" | "md" | "lg";

const variantClasses: Record<Variant, string> = {
  accent:
    "bg-[var(--jkd-accent)] text-[var(--jkd-on-accent)] border border-[var(--jkd-accent)] hover:opacity-90",
  dark:
    "bg-[var(--jkd-dark)] text-[var(--jkd-heading)] border border-[var(--jkd-dark)] hover:bg-[var(--jkd-bg-secondary)]",
  outline:
    "bg-[var(--jkd-outline-bg)] text-[var(--jkd-heading)] border border-[var(--jkd-border)] hover:border-[var(--jkd-border-active)] hover:bg-[var(--jkd-outline-bg-hover)]",
  simple:
    "bg-transparent text-[var(--jkd-heading)] border border-transparent hover:text-[var(--jkd-accent)] p-0",
};

const sizeClasses: Record<Size, string> = {
  sm: "h-9 px-4 text-xs",
  md: "h-11 px-5 text-[var(--jkd-font-btn-size)]",
  lg: "h-14 px-7 text-[18px]",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  loading?: boolean;
  children: ReactNode;
  className?: string;
};

type AsButton = CommonProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof CommonProps> & {
    href?: undefined;
  };

type AsLink = CommonProps &
  Omit<ComponentPropsWithoutRef<"a">, keyof CommonProps> & {
    href: string;
  };

export type ButtonProps = AsButton | AsLink;

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl font-medium " +
  "whitespace-nowrap leading-none transition-[background,color,border,opacity,transform] " +
  "duration-jkd ease-jkd focus-visible:outline-none focus-visible:ring-2 " +
  "focus-visible:ring-[var(--jkd-accent)] focus-visible:ring-offset-2 " +
  "focus-visible:ring-offset-[var(--jkd-bg)] disabled:opacity-50 disabled:pointer-events-none";

export const Button = forwardRef<HTMLElement, ButtonProps>(function Button(
  props,
  ref
) {
  const {
    variant = "accent",
    size = "md",
    iconLeft,
    iconRight,
    loading,
    className,
    children,
    ...rest
  } = props as CommonProps & { href?: string };

  const classes = cn(
    base,
    variantClasses[variant],
    variant !== "simple" && sizeClasses[size],
    loading && "pointer-events-none opacity-70",
    className
  );

  const inner = (
    <>
      {iconLeft && <span className="shrink-0">{iconLeft}</span>}
      <span>{children}</span>
      {loading ? (
        <span
          aria-hidden
          className="shrink-0 inline-flex items-end gap-[3px]"
        >
          <span className="h-1.5 w-1.5 animate-[jkd-pulse_1.2s_ease-in-out_-0.4s_infinite] rounded-full bg-current" />
          <span className="h-1.5 w-1.5 animate-[jkd-pulse_1.2s_ease-in-out_-0.2s_infinite] rounded-full bg-current" />
          <span className="h-1.5 w-1.5 animate-[jkd-pulse_1.2s_ease-in-out_0s_infinite] rounded-full bg-current" />
        </span>
      ) : (
        iconRight && <span className="shrink-0">{iconRight}</span>
      )}
    </>
  );

  if ("href" in props && props.href) {
    const { href, ...linkRest } = rest as ComponentPropsWithoutRef<"a"> & {
      href: string;
    };
    const external = /^https?:\/\//.test(href);
    if (external) {
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          className={classes}
          target="_blank"
          rel="noreferrer noopener"
          {...linkRest}
        >
          {inner}
        </a>
      );
    }
    return (
      <Link
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        className={classes}
        {...(linkRest as ComponentPropsWithoutRef<"a">)}
      >
        {inner}
      </Link>
    );
  }

  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      className={classes}
      {...(rest as ComponentPropsWithoutRef<"button">)}
    >
      {inner}
    </button>
  );
});
