import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-normal rounded-full text-sm font-semibold ring-offset-background transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 font-body text-center relative",
  {
    variants: {
      variant: {
        default: "btn-metallic-3d",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "btn-glass border border-border text-foreground hover:border-primary/50 hover:bg-primary/5",
        secondary: "btn-satin bg-secondary text-secondary-foreground hover:bg-muted",
        ghost: "hover:bg-secondary hover:text-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        hero: "btn-metallic-3d",
        heroOutline: "btn-glass border border-foreground/25 text-foreground hover:border-gold/60",
        hero3d: "btn-metallic-3d",
        chrome: "btn-chrome",
        mineral: "btn-mineral-3d",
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
        className={cn(buttonVariants({ variant, size, className }))}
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
