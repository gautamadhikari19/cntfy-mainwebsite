import React from "react";
import Link from "next/link";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  className?: string;
  children: React.ReactNode;
}

export default function Button({
  variant = "primary",
  size = "md",
  href,
  className = "",
  children,
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-heading font-medium tracking-wide transition-all duration-200 rounded-md select-none disabled:opacity-50 disabled:pointer-events-none active:scale-[0.97] transform-gpu";

  const sizeStyles = {
    sm: "px-3.5 py-1.5 text-xs",
    md: "px-5 py-2.5 text-sm",
    lg: "px-7 py-3 text-base",
  };

  const variantStyles = {
    primary:
      "bg-[#F5B82E] text-[#080B10] hover:bg-[#E5A820] hover:-translate-y-0.5 shadow-sm hover:shadow-[0_8px_20px_-6px_rgba(245,184,46,0.4)] font-semibold",
    outline:
      "border border-[#F5B82E]/60 text-[#F5B82E] hover:bg-[#F5B82E]/10 hover:border-[#F5B82E] hover:-translate-y-0.5",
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
    <button className={combinedClasses} {...props}>
      {children}
    </button>
  );
}
