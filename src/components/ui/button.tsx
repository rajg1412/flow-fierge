import { forwardRef } from "react";
import { cn } from "@/lib/utils/cn";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "secondary" | "ghost";
  size?: "default" | "sm" | "icon";
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-xl text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/60 disabled:pointer-events-none disabled:opacity-50",
          variant === "default" && "bg-sky-500 text-slate-950 hover:bg-sky-400",
          variant === "secondary" && "border border-white/10 bg-white/5 text-white hover:bg-white/10",
          variant === "ghost" && "bg-transparent text-slate-300 hover:bg-white/5 hover:text-white",
          size === "default" && "h-10 px-4",
          size === "sm" && "h-9 px-3",
          size === "icon" && "h-10 w-10",
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
