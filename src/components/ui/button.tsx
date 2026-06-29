import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-normal rounded-full text-sm font-semibold ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 font-heading text-center relative overflow-hidden tracking-tight",
  {
    variants: {
      variant: {
        default: "btn-rewind bg-white text-black hover:bg-white/90",
        destructive: "btn-rewind bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "btn-rewind border border-white/20 bg-transparent text-white hover:bg-white/5 hover:border-white/40",
        secondary: "btn-rewind bg-white/10 text-white hover:bg-white/15",
        ghost: "hover:bg-white/5 hover:text-white",
        link: "text-white underline-offset-4 hover:underline",
        hero: "btn-rewind bg-white text-black font-bold hover:bg-white/90 hover:scale-[1.02]",
        heroOutline: "btn-rewind border border-white/25 bg-transparent text-white hover:bg-white/5 hover:border-white/50",
        hero3d: "btn-rewind bg-white text-black font-bold hover:bg-white/90 hover:scale-[1.02] shadow-[0_8px_24px_-8px_rgba(255,255,255,0.4)]",
      },
      size: {
        default: "h-10 px-5 py-2",
        sm: "h-9 px-4",
        lg: "h-12 px-8 text-base",
        xl: "min-h-14 px-9 py-4 text-base",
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
