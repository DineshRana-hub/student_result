"use client";


import LoginCard from "@/components/auth/LoginCard";


export default function LoginPage() {
return (
<div className="min-h-screen flex items-center justify-center bg-gray-50">
{/* Background illustration */}
<div className="absolute inset-0 pointer-events-none overflow-hidden">
<svg className="w-full h-full" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden>
<defs>
<linearGradient id="g1" x1="0" x2="1">
<stop offset="0%" stopColor="#f8fafc" />
<stop offset="100%" stopColor="#eef2ff" />
</linearGradient>
</defs>
<rect width="100%" height="100%" fill="url(#g1)" />
{/* Simple, lightweight academic elements */}
<g opacity="0.08" transform="translate(40,40)">
<rect x="100" y="120" width="240" height="160" rx="8" fill="#111827" />
<rect x="380" y="200" width="220" height="140" rx="8" fill="#111827" />
<path d="M920 160 l40 -30 l40 30 l-40 30 z" fill="#111827" />
<circle cx="1200" cy="140" r="36" fill="#111827" />
</g>
</svg>
</div>


<div className="relative z-10 w-full max-w-md px-6">
<div className="text-center mb-6">
<img src="/logo.png" alt="School Admin" className="mx-auto h-12 w-auto" />
</div>
{/* <!-- School Logo -->
    <circle cx="220" cy="50" r="30" fill="#4f46e5" />
    <text x="220" y="55" font-size="20" text-anchor="middle" fill="white" font-family="sans-serif">🏫</text> */}


<LoginCard />


<div className="mt-6 text-center text-sm text-gray-600">
<a href="/forgot" className="hover:text-blue-700">Forgot Password?</a>
<span className="mx-2">•</span>
<a href="/register" className="text-blue-600 hover:underline">Create a New School Account</a>
</div>
</div>
</div>
);
}