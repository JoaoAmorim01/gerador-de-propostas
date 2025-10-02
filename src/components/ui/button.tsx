import * as React from "react";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "destructive" | "outline";
  size?: "default" | "icon";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    const baseClasses =
      "inline-flex items-center justify-center rounded-none font-bebas uppercase tracking-wider text-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

    const variantStyles = {
      default:
        "bg-ubuntu-yellow text-text-dark border-2 border-text-dark hover:bg-yellow-400 active:translate-y-px active:shadow-none shadow-md",
      destructive:
        "bg-red-600 text-white border-2 border-red-800 hover:bg-red-700 active:translate-y-px active:shadow-none shadow-md",
      outline:
        "border-2 border-text-dark bg-transparent hover:bg-text-dark/10 active:translate-y-px active:shadow-none shadow-md",
    };

    const sizeStyles = {
      default: "h-12 px-4 py-2",
      icon: "h-10 w-10",
    };

    const variantClasses = variantStyles[variant];
    const sizeClasses = sizeStyles[size];

    return (
      <button
        className={`${baseClasses} ${variantClasses} ${sizeClasses} ${
          size === "default" && "w-full"
        } ${className}`}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };