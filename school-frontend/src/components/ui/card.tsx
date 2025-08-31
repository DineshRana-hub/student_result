import * as React from "react";


export function Card({ className = "", children }: React.PropsWithChildren<{ className?: string }>) {
return <div className={`rounded-2xl border border-gray-200 bg-white ${className}`}>{children}</div>;
}

export function CardContent({ className = "", children }: React.PropsWithChildren<{ className?: string }>) {
return <div className={`p-6 ${className}`}>{children}</div>;
}