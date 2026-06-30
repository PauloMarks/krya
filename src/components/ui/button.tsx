import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-normal rounded-xl text-sm font-medium ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 font-heading text-center relative overflow-hidden",
  {
    variants: {
      variant: {
        default: "neu-btn btn-rewind bg-[hsl(var(--btn-green-dark))] text-primary-foreground font-semibold hover:scale-[1.02] hover:bg-[hsl(var(--btn-green-darker))]",
        destructive: "neu-btn btn-rewind bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "neu-btn btn-rewind border border-primary/40 bg-transparent text-primary hover:bg-primary/10 hover:border-primary",
        secondary: "neu-btn btn-rewind bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-secondary hover:text-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        hero: "neu-btn btn-rewind bg-[image:var(--gradient-btn-green)] text-primary-foreground font-bold hover:scale-[1.02] before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent before:-translate-x-full hover:before:translate-x-full before:transition-transform before:duration-700 before:ease-in-out",
        heroOutline: "neu-btn btn-rewind border-2 border-primary/60 bg-transparent text-primary hover:bg-primary/10 hover:scale-[1.02] before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-primary/20 before:to-transparent before:-translate-x-full hover:before:translate-x-full before:transition-transform before:duration-700 before:ease-in-out",
        hero3d: "neu-btn btn-rewind bg-[image:var(--gradient-btn-green)] text-primary-foreground font-bold before:absolute before:inset-x-0 before:top-0 before:h-1/2 before:bg-gradient-to-b before:from-white/15 before:to-transparent before:rounded-t-xl",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-12 px-8 text-base",
        xl: "min-h-16 px-10 py-4 text-lg",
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

const REWIND_VARIANTS = new Set(["default", "destructive", "outline", "secondary", "hero", "heroOutline", "hero3d"]);

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, onClick, children, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";

    const createRipple = (event: React.MouseEvent<HTMLButtonElement>) => {
      const button = event.currentTarget;
      const rect = button.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = event.clientX - rect.left - size / 2;
      const y = event.clientY - rect.top - size / 2;

      const ripple = document.createElement("span");
      ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: radial-gradient(circle, hsl(var(--primary-foreground) / 0.4) 0%, transparent 70%);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple-effect 0.6s ease-out forwards;
        pointer-events: none;
        z-index: 10;
      `;

      button.appendChild(ripple);

      setTimeout(() => {
        ripple.remove();
      }, 600);

      onClick?.(event);
    };

    // Auto-wrap plain string children with the rewind glitch span
    const variantKey = (variant ?? "default") as string;
    const wrappedChildren =
      !asChild && typeof children === "string" && REWIND_VARIANTS.has(variantKey)
        ? <span className="btn-rewind-text" data-text={children}>{children}</span>
        : children;

    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        onClick={createRipple}
        {...props}
      >
        {wrappedChildren}
      </Comp>
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
