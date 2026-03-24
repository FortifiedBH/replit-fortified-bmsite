import * as React from "react";
import { cn } from "@/lib/utils";

const variantStyles = {
  primary: "bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-lg hover:-translate-y-0.5",
  accent: "bg-accent text-accent-foreground hover:bg-accent/90 hover:shadow-[0_0_20px_rgba(200,230,53,0.4)] hover:-translate-y-0.5",
  outline: "border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground",
  ghost: "hover:bg-muted text-foreground",
  default: "bg-primary text-primary-foreground hover:bg-primary/90",
};

const sizeStyles = {
  sm: "h-9 px-4 text-sm",
  md: "h-12 px-8 text-base",
  lg: "h-14 px-10 text-lg",
  default: "h-12 px-8 text-base",
  icon: "h-9 w-9",
};

export function buttonVariants({ variant = "primary", size = "md" }: { variant?: keyof typeof variantStyles; size?: keyof typeof sizeStyles } = {}) {
  const baseStyles = "inline-flex items-center justify-center font-display uppercase tracking-wider rounded-none transition-all focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
  return cn(baseStyles, variantStyles[variant] || variantStyles.primary, sizeStyles[size] || sizeStyles.md);
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof variantStyles;
  size?: keyof typeof sizeStyles;
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", asChild = false, children, ...props }, ref) => {
    if (asChild && React.isValidElement(children)) {
      return React.cloneElement(children as React.ReactElement<any>, {
        className: cn(buttonVariants({ variant, size }), className, (children as React.ReactElement<any>).props?.className),
        ref,
      });
    }

    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button };
