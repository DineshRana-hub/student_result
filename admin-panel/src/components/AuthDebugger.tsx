// components/AuthDebugger.tsx
"use client";

import { useEffect, useState } from "react";
import { getTokenFromCookie } from "@/services/admin/authService";

export default function AuthDebugger() {
  const [token, setToken] = useState<string | null>(null);
  const [tokenDetails, setTokenDetails] = useState<any>(null);

  useEffect(() => {
    const tokenFromCookie = getTokenFromCookie();
    setToken(tokenFromCookie);

    if (tokenFromCookie) {
      try {
        // Just decode the token to see its contents (without verification)
        const payload = JSON.parse(atob(tokenFromCookie.split('.')[1]));
        setTokenDetails(payload);
      } catch (error) {
        console.error("Failed to parse token:", error);
      }
    }
  }, []);

  return (
    
    <div style={{ padding: '1rem', background: '#f5f5f5', border: '1px solid #ccc', margin: '1rem 0' }}>
      <h3>Auth Debug Information</h3>
      <p><strong>Token exists:</strong> {token ? 'Yes' : 'No'}</p>
      {tokenDetails && (
        <div>
          <p><strong>Token payload:</strong></p>
          <pre style={{ background: '#fff', padding: '0.5rem', overflow: 'auto' }}>
            {JSON.stringify(tokenDetails, null, 2)}
          </pre>
          <p><strong>Expires:</strong> {new Date(tokenDetails.exp * 1000).toLocaleString()}</p>
          <p><strong>Current time:</strong> {new Date().toLocaleString()}</p>
          <p><strong>Is expired:</strong> {tokenDetails.exp * 1000 < Date.now() ? 'Yes' : 'No'}</p>
        </div>
      )}
    </div>
  );
}