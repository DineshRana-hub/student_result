'use client';

import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

type Props = {
  open: boolean;
  email?: string;
  loading?: boolean;
  error?: string | null;
  onClose: () => void;
  onVerify: (otp: string) => Promise<void> | void;
  onResend?: () => Promise<void> | void;
  expiryText?: string; // e.g. "Code expires in 5 minutes"
};

export default function OtpModal({
  open,
  email,
  loading = false,
  error = null,
  onClose,
  onVerify,
  onResend,
  expiryText = 'Code expires in 5 minutes',
}: Props) {
  const [digits, setDigits] = useState<string[]>(new Array(6).fill(''));
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);
  const [localError, setLocalError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) {
      setDigits(new Array(6).fill(''));
      setLocalError(null);
    } else {
      // focus first input when opened
      setTimeout(() => inputsRef.current[0]?.focus(), 80);
    }
  }, [open]);

  // combine digits
  const otp = digits.join('');

  const setDigit = (idx: number, val: string) => {
    if (val.length > 1) {
      // ignore multi char here (paste handler will cover paste)
      val = val.slice(-1);
    }
    if (!/^\d?$/.test(val)) return;
    setDigits((d) => {
      const next = [...d];
      next[idx] = val;
      return next;
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, idx: number) => {
    const key = e.key;
    if (key === 'Backspace') {
      if (digits[idx] === '') {
        // move to previous
        inputsRef.current[Math.max(0, idx - 1)]?.focus();
      } else {
        setDigit(idx, '');
      }
    } else if (key === 'ArrowLeft') {
      inputsRef.current[Math.max(0, idx - 1)]?.focus();
    } else if (key === 'ArrowRight') {
      inputsRef.current[Math.min(5, idx + 1)]?.focus();
    }
  };

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>, idx: number) => {
    const val = e.target.value;
    if (val.length === 0) {
      setDigit(idx, '');
      return;
    }

    // if user typed/pasted multiple digits in single input, handle paste here
    if (val.length > 1) {
      const cleaned = val.replace(/\D/g, '').slice(0, 6 - idx).split('');
      setDigits((d) => {
        const next = [...d];
        for (let i = 0; i < cleaned.length; i++) {
          next[idx + i] = cleaned[i];
        }
        return next;
      });
      // focus the last filled
      const lastIdx = Math.min(5, idx + cleaned.length - 1);
      setTimeout(() => inputsRef.current[lastIdx]?.focus(), 0);
      return;
    }

    if (!/^\d$/.test(val)) return;
    setDigit(idx, val);
    // move focus to next
    setTimeout(() => inputsRef.current[Math.min(5, idx + 1)]?.focus(), 0);
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;
    const arr = pasted.split('');
    setDigits((d) => {
      const next = [...d];
      for (let i = 0; i < arr.length; i++) {
        next[i] = arr[i];
      }
      return next;
    });
    setTimeout(() => inputsRef.current[Math.min(5, arr.length - 1)]?.focus(), 0);
    e.preventDefault();
  };

 const handleVerify = async () => {
  if (digits.some((d) => d === '')) {
    setLocalError('Please enter the 6-digit code.');
    return;
  }
  const otp = digits.join('');
  setLocalError(null);
  try {
    await onVerify(otp);
  } catch (err: any) {
    setLocalError(err?.message ?? 'Verification failed. Please try again.');
  }
};


  const handleResend = async () => {
    try {
      if (onResend) {
        await onResend();
      }
    } catch (err: any) {
      setLocalError(err?.message ?? 'Failed to resend code.');
    }
  };

  if (!open) return null;

  return (
    // overlay
    <div
      aria-modal="true"
      role="dialog"
      aria-label="OTP verification"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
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
          <h3 className="text-lg font-semibold">Verify Your Email</h3>
          <p className="mt-1 text-sm text-gray-500">
            Enter the 6-digit code sent to your{email ? <> <strong> {email}</strong></> : ' email'}.
          </p>
        </div>

        <div className="mt-6">
          {/* inputs */}
          <div
            onPaste={handlePaste}
            className="flex items-center justify-center gap-3"
            aria-hidden={false}
          >
            {digits.map((d, i) => (
              <input
                key={i}
               ref={(el) => {
  inputsRef.current[i] = el;
}}
                type="text"
                inputMode="numeric"
                pattern="\d*"
                maxLength={1}
                value={d}
                onChange={(e) => handleInput(e, i)}
                onKeyDown={(e) => handleKeyDown(e, i)}
                className="w-12 h-12 sm:w-14 sm:h-14 text-center rounded-lg border border-gray-200 focus:border-blue-300 focus:ring-2 focus:ring-blue-100 outline-none text-lg font-medium transition"
                aria-label={`Digit ${i + 1}`}
              />
            ))}
          </div>

          {/* note / expiry */}
          <div className="mt-3 text-center text-xs text-gray-500">{expiryText}</div>

          {/* error */}
          {(localError || error) && (
            <div className="mt-3 text-center text-sm text-red-600">{localError ?? error}</div>
          )}

          {/* verify button */}
          <div className="mt-6">
            <button
              onClick={handleVerify}
              disabled={loading}
              className="w-full inline-flex items-center justify-center px-4 py-2 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? 'Verifying…' : 'Verify'}
            </button>
          </div>

          {/* resend */}
          <div className="mt-3 text-center">
            <button
              onClick={handleResend}
              disabled={!onResend}
              className="text-sm text-blue-600 hover:underline"
            >
              Resend Code
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
