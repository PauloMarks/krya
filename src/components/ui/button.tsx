import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-normal rounded-xl text-sm font-medium ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 font-heading text-center relative overflow-hidden",
  {
    variants: {
      variant: {
        default: "bg-gradient-to-r from-[#e8c97a] via-[#f0d68a] to-[#c9a044] text-[#1a1a2e] font-semibold shadow-[0_0_25px_rgba(232,201,122,0.5)] hover:shadow-[0_0_35px_rgba(232,201,122,0.7)] hover:scale-105",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-[#c9a044]/50 bg-transparent text-[#e8c97a] hover:bg-[#e8c97a]/10 hover:border-[#e8c97a] hover:shadow-[0_0_20px_rgba(232,201,122,0.3)]",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-secondary hover:text-foreground",
        link: "text-[#e8c97a] underline-offset-4 hover:underline",
        hero: "bg-gradient-to-r from-[#e8c97a] via-[#f0d68a] to-[#c9a044] text-[#1a1a2e] font-bold shadow-[0_0_30px_rgba(232,201,122,0.6)] hover:shadow-[0_0_45px_rgba(232,201,122,0.8)] hover:scale-105 before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/40 before:to-transparent before:-translate-x-full hover:before:translate-x-full before:transition-transform before:duration-700 before:ease-in-out",
        heroOutline: "border-2 border-[#e8c97a] bg-transparent text-[#e8c97a] hover:bg-[#e8c97a]/10 hover:scale-105 shadow-[0_0_20px_rgba(232,201,122,0.3)] hover:shadow-[0_0_30px_rgba(232,201,122,0.5)] before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-[#e8c97a]/20 before:to-transparent before:-translate-x-full hover:before:translate-x-full before:transition-transform before:duration-700 before:ease-in-out",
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

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, onClick, ...props }, ref) => {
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
    
    return (
      <Comp 
        className={cn(buttonVariants({ variant, size, className }))} 
        ref={ref} 
        onClick={createRipple}
        {...props} 
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
