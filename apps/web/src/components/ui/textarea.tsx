"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "flex min-h-[120px] w-full rounded-lg border bg-white px-4 py-3 text-base text-gray-900 transition-colors resize-y",
          "placeholder:text-gray-400",
          "focus:outline-none focus:ring-2 focus:ring-primary-50 focus:border-primary",
          "disabled:cursor-not-allowed disabled:bg-gray-100 disabled:opacity-50",
          error
            ? "border-error focus:ring-error-50 focus:border-error"
            : "border-gray-200 hover:border-gray-300",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";

export { Textarea };
