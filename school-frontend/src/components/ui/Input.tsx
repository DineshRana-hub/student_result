"use client";


import React from "react";


export default function Input({
id,
label,
type = "text",
value,
onChange,
placeholder,
autoComplete,
}: {
id: string;
label?: string;
type?: string;
value: string;
onChange: (v: string) => void;
placeholder?: string;
autoComplete?: string;
}) {
return (
<div>
{label && <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>}
<input
id={id}
name={id}
type={type}
value={value}
onChange={(e) => onChange(e.target.value)}
placeholder={placeholder}
autoComplete={autoComplete}
className="block w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
/>
</div>
);
}