"use client";

import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  type?: "button" | "submit" | "reset";
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  fullWidth?: boolean;
  disabled?: boolean;
  variant?: "primary" | "secondary" | "danger";
}

export default function Button({
  children,
  type = "button",
  onClick,
  fullWidth = false,
  disabled = false,
  variant = "primary",
}: ButtonProps) {
  const baseClasses =
    "flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium shadow-sm transition focus:outline-none";

  const variants: Record<"primary" | "secondary" | "danger", string> = {
    primary:
      "bg-blue-600 text-white hover:bg-blue-700 disabled:bg-blue-400",
    secondary:
      "bg-gray-200 text-gray-800 hover:bg-gray-300 disabled:bg-gray-300",
    danger:
      "bg-red-600 text-white hover:bg-red-700 disabled:bg-red-400",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variants[variant]} ${
        fullWidth ? "w-full" : ""
      } ${disabled ? "cursor-not-allowed opacity-70" : ""}`}
    >
      {children}
      {disabled && <span className="sr-only">Button disabled</span>}
    </button>
  );
}
