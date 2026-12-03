import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "btn-palette hox-button inline-flex items-center justify-center gap-2 whitespace-normal rounded-none text-sm font-semibold ring-offset-background transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 font-body text-center relative",
  {
    variants: {
      variant: {
        metric: "",
        default: "btn-diamond",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "btn-blue-outline",
        secondary: "btn-blue-soft",
        ghost: "btn-blue-ghost",
        link: "btn-blue-link underline-offset-4 hover:underline",
        hero: "btn-diamond",
        heroOutline: "btn-blue-outline",
        hero3d: "btn-diamond",
        chrome: "btn-diamond",
        mineral: "btn-diamond",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "min-h-10 px-4 py-2",
        lg: "h-12 px-8 text-base",
        xl: "min-h-14 px-7 py-4 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, children, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";

    return (
      <Comp
        className={variant === "metric" ? cn(className) : cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      >
        {children}
      </Comp>
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
