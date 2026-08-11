import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type Variant = "primary" | "outline" | "ghost";

interface ButtonProps {
  href?: string;
  variant?: Variant;
  children: ReactNode;
  withArrow?: boolean;
  className?: string;
}

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-brand text-white hover:bg-brand-hover shadow-sm",
  outline:
    "border border-brand text-brand hover:bg-brand-soft",
  ghost:
    "text-brand hover:text-brand-hover"
};

export default function Button({
  href = "#",
  variant = "primary",
  children,
  withArrow = false,
  className = ""
}: ButtonProps) {
  const base =
    "inline-flex items-center gap-2 rounded-[4px] px-6 py-3 text-base font-medium transition-colors";
  const isGhost = variant === "ghost";
  const styles = isGhost
    ? `${variantStyles.ghost} px-0 py-0`
    : `${base} ${variantStyles[variant]}`;

  return (
    <Link href={href} className={`${styles} ${className}`}>
      <span>{children}</span>
      {withArrow && <ArrowRight className="h-4 w-4" aria-hidden />}
    </Link>
  );
}
