"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { login } from "@/services/admin/authService";

  
export default function LoginCard() {
 const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

async function handleSubmit(e: React.FormEvent) {
 e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await login({ email, password });

      // Save token in localStorage (or cookie)
      document.cookie = `token=${response.token}; path=/; secure; sameSite=lax`;

      if(response.role=="admin"){  router.push("/admin/dashboard");}
       else{ router.push("/admin/dashboard") }
    } catch (err: any) {
      setError(err.response?.data?.message || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };
    
return (
<div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6">
<h2 className="text-2xl font-semibold text-gray-900 text-center">Sign in to your account</h2>
<p className="text-sm text-gray-500 text-center mt-1">Enter your school admin credentials</p>


<form onSubmit={handleSubmit} className="mt-6 space-y-4">
{error && <div className="text-sm text-red-600">{error}</div>}


<Input
id="email"
label="Email"
type="email"
value={email}
onChange={(v) => setEmail(v)}
placeholder="you@school.edu"
autoComplete="email"
/>


<Input
id="password"
label="Password"
type="password"
value={password}
onChange={(v) => setPassword(v)}
placeholder="••••••••"
autoComplete="current-password"
/>


<Button type="submit" fullWidth disabled={loading}>
{loading ? "Signing in..." : "Login"}
</Button>
</form>
</div>
);
}