import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger" | "ink";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-on-accent hover:bg-signal border-transparent",
  secondary:
    "bg-surface-lowest text-primary border-outline-variant hover:bg-surface-low",
  ghost: "bg-transparent text-secondary border-transparent hover:text-primary",
  danger:
    "bg-surface-lowest text-error border-error/40 hover:bg-error-container",
  ink: "bg-primary text-on-primary border-transparent hover:bg-primary-container",
};

type Common = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
};

type ButtonAsButton = Common &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsLink = Common & { href: string; className?: string };

export function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonAsButton | ButtonAsLink) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-[4px] border px-3.5 py-2 text-sm font-medium transition-colors duration-100 ease-out disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`;

  if ("href" in props && props.href) {
    return (
      <Link href={props.href} className={classes}>
        {children}
      </Link>
    );
  }

  const buttonProps = props as ButtonAsButton;
  return (
    <button
      type={buttonProps.type ?? "button"}
      className={classes}
      {...buttonProps}
    >
      {children}
    </button>
  );
}
