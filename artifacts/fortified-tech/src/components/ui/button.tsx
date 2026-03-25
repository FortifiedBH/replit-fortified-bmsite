import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

const variantStyles = {
  primary: "bg-[#C8F8A9] text-[#0F3D3A] hover:bg-[#0F3D3A] hover:text-[#F2F5F1] rounded-[6px]",
  accent:  "bg-[#C8F8A9] text-[#0F3D3A] hover:bg-[#0F3D3A] hover:text-[#F2F5F1] rounded-[6px]",
  outline: "bg-[#C8F8A9] text-[#0F3D3A] hover:bg-[#0F3D3A] hover:text-[#F2F5F1] rounded-[6px]",
  ghost:   "bg-[#C8F8A9] text-[#0F3D3A] hover:bg-[#0F3D3A] hover:text-[#F2F5F1] rounded-[6px]",
  default: "bg-[#C8F8A9] text-[#0F3D3A] hover:bg-[#0F3D3A] hover:text-[#F2F5F1] rounded-[6px]",
  white:   "bg-[#C8F8A9] text-[#0F3D3A] hover:bg-[#0F3D3A] hover:text-[#F2F5F1] rounded-[6px]",
};

const sizeStyles = {
  sm:      "h-9 px-5 text-sm",
  md:      "h-11 px-8 text-base",
  lg:      "h-12 px-10 text-base",
  default: "h-11 px-8 text-base",
  icon:    "h-9 w-9",
};

export function buttonVariants({ variant = "primary", size = "md" }: { variant?: keyof typeof variantStyles; size?: keyof typeof sizeStyles } = {}) {
  const baseStyles = "inline-flex items-center justify-center font-display uppercase tracking-wider transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#E0F479] focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
  return cn(baseStyles, variantStyles[variant] || variantStyles.primary, sizeStyles[size] || sizeStyles.md);
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof variantStyles;
  size?: keyof typeof sizeStyles;
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
