import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Container({
  children,
  as: Tag = "div",
  size = "default",
  className,
}: {
  children: ReactNode;
  as?: ElementType;
  size?: "sm" | "md" | "lg" | "xl" | "default";
  className?: string;
}) {
  const sizes = {
    sm: "max-w-[540px]",
    md: "max-w-[760px]",
    lg: "max-w-[960px]",
    xl: "max-w-[1100px]",
    default: "max-w-[1200px]",
  } as const;

  return (
    <Tag className={cn("mx-auto w-full px-5 md:px-6 lg:px-8", sizes[size], className)}>
      {children}
    </Tag>
  );
}
