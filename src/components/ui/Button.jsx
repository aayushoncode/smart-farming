import React from 'react';
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const Button = React.forwardRef(({ className, variant = 'primary', size = 'default', children, ...props }, ref) => {
  const baseStyles = "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-green disabled:opacity-50 disabled:pointer-events-none ring-offset-light-bg";
  
  const variants = {
    primary: "bg-primary-green text-white hover:bg-green-800 shadow-sm",
    secondary: "bg-secondary-green text-white hover:bg-green-600 shadow-sm",
    accent: "bg-accent-yellow text-earth-brown hover:bg-yellow-500 shadow-sm",
    outline: "border border-gray-300 hover:bg-gray-100 text-earth-brown",
    ghost: "hover:bg-gray-100 text-earth-brown",
    danger: "bg-red-500 text-white hover:bg-red-600 shadow-sm",
  };

  const sizes = {
    default: "h-10 py-2 px-4",
    sm: "h-8 px-3 rounded-md text-xs",
    lg: "h-12 px-8 rounded-md text-base",
    icon: "h-10 w-10",
  };

  return (
    <button
      ref={ref}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
});

Button.displayName = "Button";
