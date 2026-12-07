import React from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  isLoading?: boolean;
  className?: string;
  children: React.ReactNode;
}

export default function Button({
  variant = "primary",
  size = "md",
  href,
  isLoading = false,
  disabled = false,
  className = "",
  children,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || isLoading;

  const baseStyles =
    "inline-flex items-center justify-center gap-2 font-heading font-medium tracking-wide transition-all duration-200 rounded-md select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080B10] disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none active:scale-[0.98] transform-gpu";

  const sizeStyles = {
    sm: "min-h-[36px] px-3.5 py-1.5 text-xs",
    md: "min-h-[42px] px-5 py-2.5 text-sm",
    lg: "min-h-[48px] px-7 py-3 text-base",
  };

  const variantStyles = {
    primary:
      "bg-[#F5B82E] text-[#080B10] hover:bg-[#E5A820] hover:-translate-y-0.5 font-semibold",
    outline:
      "border border-[#F5B82E]/50 text-[#F5B82E] hover:bg-[#F5B82E]/10 hover:border-[#F5B82E] hover:-translate-y-0.5",
    ghost:
      "text-[#F5F5F5] hover:text-[#F5B82E] hover:bg-white/5",
  };

  const combinedClasses = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button
      disabled={isDisabled}
      aria-busy={isLoading || undefined}
      className={combinedClasses}
      {...props}
    >
      {isLoading && <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />}
      {children}
    </button>
  );
}
