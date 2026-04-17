import Image from "next/image";
import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

function isExternal(href: string) {
  return /^https?:\/\//.test(href);
}

export const mdxComponents = {
  h1: (props: ComponentPropsWithoutRef<"h1">) => (
    <h1 {...props} className={cn("mt-10 mb-6", props.className)} />
  ),
  h2: (props: ComponentPropsWithoutRef<"h2">) => (
    <h2 {...props} className={cn("mt-14 mb-5 text-display-3", props.className)} />
  ),
  h3: (props: ComponentPropsWithoutRef<"h3">) => (
    <h3 {...props} className={cn("mt-10 mb-4 text-display-4", props.className)} />
  ),
  h4: (props: ComponentPropsWithoutRef<"h4">) => (
    <h4 {...props} className={cn("mt-8 mb-3 text-display-5", props.className)} />
  ),
  h5: (props: ComponentPropsWithoutRef<"h5">) => (
    <h5 {...props} className={cn("mt-6 mb-2 text-display-6", props.className)} />
  ),
  h6: (props: ComponentPropsWithoutRef<"h6">) => (
    <h6 {...props} className={cn("mt-5 mb-2", props.className)} />
  ),

  p: (props: ComponentPropsWithoutRef<"p">) => (
    <p
      {...props}
      className={cn(
        "my-5 leading-[1.65] text-[var(--jkd-text)] [&>strong]:text-[var(--jkd-heading)]",
        props.className
      )}
    />
  ),

  a: ({ href = "#", children, ...rest }: ComponentPropsWithoutRef<"a">) => {
    const external = isExternal(href);
    if (external) {
      return (
        <a
          {...rest}
          href={href}
          target="_blank"
          rel="noreferrer noopener"
          className={cn(
            "hover-link text-[var(--jkd-heading)] underline-offset-4 hover:text-[var(--jkd-accent)]",
            rest.className
          )}
        >
          {children}
        </a>
      );
    }
    return (
      <Link
        href={href}
        className={cn(
          "hover-link text-[var(--jkd-heading)] hover:text-[var(--jkd-accent)]",
          rest.className
        )}
      >
        {children as ReactNode}
      </Link>
    );
  },

  ul: (props: ComponentPropsWithoutRef<"ul">) => (
    <ul
      {...props}
      className={cn(
        "my-5 list-disc space-y-2 pl-6 text-[var(--jkd-text)] marker:text-[var(--jkd-accent)]",
        props.className
      )}
    />
  ),
  ol: (props: ComponentPropsWithoutRef<"ol">) => (
    <ol
      {...props}
      className={cn(
        "my-5 list-decimal space-y-2 pl-6 text-[var(--jkd-text)] marker:text-[var(--jkd-accent)]",
        props.className
      )}
    />
  ),
  li: (props: ComponentPropsWithoutRef<"li">) => (
    <li {...props} className={cn("leading-[1.55]", props.className)} />
  ),

  blockquote: (props: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote
      {...props}
      className={cn(
        "my-8 border-l-2 border-[var(--jkd-accent)] bg-[var(--jkd-bg-secondary)] px-5 py-3 italic text-[var(--jkd-heading)]",
        props.className
      )}
    />
  ),

  hr: (props: ComponentPropsWithoutRef<"hr">) => (
    <hr {...props} className={cn("my-12 border-[var(--jkd-border)]", props.className)} />
  ),

  code: (props: ComponentPropsWithoutRef<"code">) => (
    <code
      {...props}
      className={cn(
        "rounded-md border border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)] px-1.5 py-0.5 text-[0.9em] text-[var(--jkd-heading)]",
        props.className
      )}
    />
  ),

  pre: (props: ComponentPropsWithoutRef<"pre">) => (
    <pre
      {...props}
      className={cn(
        "my-6 overflow-x-auto rounded-lg border border-[var(--jkd-border)] bg-[var(--jkd-dark)] p-5 text-sm leading-[1.6] text-[var(--jkd-heading)] [&_code]:border-0 [&_code]:bg-transparent [&_code]:p-0",
        props.className
      )}
    />
  ),

  img: ({ src = "", alt = "", ...rest }: ComponentPropsWithoutRef<"img">) => {
    // If consumer passes width/height, use next/image; otherwise native img
    if (rest.width && rest.height) {
      return (
        <Image
          src={src}
          alt={alt}
          width={Number(rest.width)}
          height={Number(rest.height)}
          className={cn("my-8 rounded-lg border border-[var(--jkd-border)]", rest.className)}
        />
      );
    }
    // eslint-disable-next-line @next/next/no-img-element
    return (
      <img
        src={src}
        alt={alt}
        {...rest}
        className={cn("my-8 rounded-lg border border-[var(--jkd-border)]", rest.className)}
      />
    );
  },

  table: (props: ComponentPropsWithoutRef<"table">) => (
    <div className="my-8 overflow-x-auto rounded-lg border border-[var(--jkd-border)]">
      <table {...props} className={cn("w-full text-sm", props.className)} />
    </div>
  ),
  th: (props: ComponentPropsWithoutRef<"th">) => (
    <th
      {...props}
      className={cn(
        "border-b border-[var(--jkd-border)] bg-[var(--jkd-bg-secondary)] px-4 py-3 text-left font-medium text-[var(--jkd-heading)]",
        props.className
      )}
    />
  ),
  td: (props: ComponentPropsWithoutRef<"td">) => (
    <td
      {...props}
      className={cn(
        "border-b border-[var(--jkd-border)] px-4 py-3 text-[var(--jkd-text)]",
        props.className
      )}
    />
  ),
} as const;
