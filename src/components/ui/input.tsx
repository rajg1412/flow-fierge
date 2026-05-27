import { forwardRef } from "react";
import { cn } from "@/lib/utils/cn";

export const Input = forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          "h-10 w-full rounded-xl border border-white/10 bg-slate-950/40 px-3 text-sm text-white placeholder:text-slate-500 shadow-sm transition focus:border-sky-500/60 focus:outline-none focus:ring-2 focus:ring-sky-500/20",
          className
        )}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";
