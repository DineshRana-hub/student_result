"use client";

import React, { useState } from "react";
import { X } from "lucide-react";

type Props = {
  open: boolean;
  loading?: boolean;
  error?: string | null;
  onClose: () => void;
  onSetPassword: (password: string) => Promise<void> | void;
};

export default function SetPasswordModal({
  open,
  loading = false,
  error = null,
  onClose,
  onSetPassword,
}: Props) {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [localError, setLocalError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!password || !confirmPassword) {
      setLocalError("Both fields are required.");
      return;
    }
    if (password !== confirmPassword) {
      setLocalError("Passwords do not match.");
      return;
    }
    if (password.length < 6) {
      setLocalError("Password must be at least 6 characters.");
      return;
    }

    setLocalError(null);
    try {
      await onSetPassword(password);
    } catch (err: any) {
      setLocalError(err?.message ?? "Failed to set password.");
    }
  };

  if (!open) return null;

  return (
    <div
      aria-modal="true"
      role="dialog"
      aria-label="Set Password"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      {/* overlay */}
      <div
        className="absolute inset-0 bg-black/40 transition-opacity"
        onClick={onClose}
        aria-hidden
      />

      {/* modal panel */}
      <div className="relative z-10 w-full max-w-md bg-white rounded-2xl shadow-xl p-6">
        {/* close */}
        <button
          aria-label="Close"
          onClick={onClose}
          className="absolute top-3 right-3 rounded-md p-1 text-gray-600 hover:bg-gray-100"
        >
          <X size={18} />
        </button>

        <div className="text-center">
          <h3 className="text-lg font-semibold">Set Your Password</h3>
          <p className="mt-1 text-sm text-gray-500">
            Create a strong password for your account.
          </p>
        </div>

        {/* inputs */}
        <div className="mt-6 space-y-4">
          <input
            type="password"
            placeholder="New Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-blue-300 focus:ring-2 focus:ring-blue-100 outline-none text-sm"
          />
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-blue-300 focus:ring-2 focus:ring-blue-100 outline-none text-sm"
          />
        </div>

        {/* error */}
        {(localError || error) && (
          <div className="mt-3 text-center text-sm text-red-600">
            {localError ?? error}
          </div>
        )}

        {/* button */}
        <div className="mt-6">
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full inline-flex items-center justify-center px-4 py-2 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? "Saving…" : "Set Password"}
          </button>
        </div>
      </div>
    </div>
  );
}
