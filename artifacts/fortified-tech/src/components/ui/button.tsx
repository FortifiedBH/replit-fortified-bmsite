import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

const variantStyles = {
  primary: "bg-[#C8F8A9] text-[#0F3D3A] hover:bg-[#0F3D3A] hover:text-[#F2F5F1]",
  accent:  "bg-[#0F3D3A] text-[#F2F5F1] hover:bg-[#C8F8A9] hover:text-[#0F3D3A]",
  outline: "bg-[#F4F5F1] text-[#001F3E] hover:bg-[#001F3E] hover:text-[#F4F5F1]",
  ghost:   "bg-[#F4F5F1] text-[#001F3E] hover:bg-[#001F3E] hover:text-[#F4F5F1]",
  default: "bg-[#C8F8A9] text-[#0F3D3A] hover:bg-[#0F3D3A] hover:text-[#F2F5F1]",
  white:   "bg-[#F4F5F1] text-[#001F3E] hover:bg-[#001F3E] hover:text-[#F4F5F1]",
  mint:    "bg-[#C8F8A9] text-[#0F3D3A] hover:bg-[#0F3D3A] hover:text-[#F2F5F1]",
  volt:    "bg-[#E0F479] text-[#001F3E] hover:bg-[#001F3E] hover:text-[#F4F5F1]",
};

const sizeStyles = {
  sm:      "h-9 px-4 text-sm",
  md:      "h-11 px-4 text-sm",
  lg:      "h-12 px-4 text-sm",
  default: "h-11 px-4 text-sm",
  icon:    "h-9 w-9",
};

export function buttonVariants({ variant = "primary", size = "md" }: { variant?: keyof typeof variantStyles; size?: keyof typeof sizeStyles } = {}) {
  const baseStyles = "inline-flex items-center justify-center font-sans font-medium rounded-[6px] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#E0F479] focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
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
