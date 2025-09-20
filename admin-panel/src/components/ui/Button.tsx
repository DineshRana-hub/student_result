"use client";


import React from "react";


export default function Button({
children,
type = "button",
onClick,
fullWidth = false,
disabled = false,
}: {
children: React.ReactNode;
type?: "button" | "submit" | "reset";
onClick?: (e: any) => void;
fullWidth?: boolean;
disabled?: boolean;
}) {
return (
<button
type={type}
onClick={onClick}
disabled={disabled}
className={`flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium shadow-sm transition disabled:opacity-60 ${
fullWidth ? "w-full" : ""
} bg-blue-600 text-white hover:bg-blue-700`}
>
{children}
</button>
);
}