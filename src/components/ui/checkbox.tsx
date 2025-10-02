"use client";

import * as React from "react";

const Checkbox = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    checked?: boolean;
    onCheckedChange?: (checked: boolean) => void;
  }
>(({ className, checked, onCheckedChange, ...props }, ref) => (
  <button
    type="button"
    role="checkbox"
    aria-checked={checked}
    data-state={checked ? "checked" : "unchecked"}
    ref={ref}
    className={`peer h-5 w-5 shrink-0 rounded-none border-2 border-text-dark ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-ubuntu-yellow data-[state=checked]:text-text-dark ${className}`}
    onClick={() => onCheckedChange?.(!checked)}
    {...props}
  >
    {checked && (
      <div className="flex items-center justify-center text-current">
        <svg viewBox="0 0 8 8">
          <path
            d="M1,4 L3,6 L7,2"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
          />
        </svg>
      </div>
    )}
  </button>
));
Checkbox.displayName = "Checkbox";

export { Checkbox };