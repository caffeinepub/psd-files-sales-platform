import type React from "react";
import { useEffect, useRef, useState } from "react";

interface PasswordGateProps {
  onAuthenticated: () => void;
}

export default function PasswordGate({ onAuthenticated }: PasswordGateProps) {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isShaking, setIsShaking] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Focus the input after mount
    const timer = setTimeout(() => inputRef.current?.focus(), 100);
    return () => clearTimeout(timer);
  }, []);

  function getStoredPassword(): string {
    return localStorage.getItem("chackmate_password") || "admin123";
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (password === getStoredPassword()) {
      setError("");
      onAuthenticated();
    } else {
      setError("Incorrect password. Please try again.");
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 500);
      setPassword("");
    }
  }

  return (
    <div
      data-ocid="password_gate.modal"
      className="fixed inset-0 flex items-center justify-center p-4"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.10 0.06 290), oklch(0.15 0.08 285))",
        zIndex: 9999,
      }}
    >
      {/* Animated background orbs */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="absolute rounded-full"
          style={{
            width: 600,
            height: 600,
            top: "-200px",
            right: "-150px",
            background: "oklch(0.52 0.23 290 / 0.08)",
            filter: "blur(80px)",
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: 400,
            height: 400,
            bottom: "-100px",
            left: "-100px",
            background: "oklch(0.44 0.24 300 / 0.10)",
            filter: "blur(60px)",
          }}
        />
      </div>

      {/* Gate card */}
      <div
        className="relative w-full max-w-sm"
        style={{
          animation: isShaking ? "shake 0.5s ease" : undefined,
        }}
      >
        <div
          className="rounded-2xl overflow-hidden"
          style={{
            background: "oklch(0.14 0.05 285 / 0.85)",
            border: "1px solid oklch(0.52 0.23 290 / 0.35)",
            backdropFilter: "blur(24px)",
            boxShadow:
              "0 32px 80px -16px oklch(0.10 0.06 290 / 0.8), 0 0 0 1px oklch(0.52 0.23 290 / 0.10) inset",
          }}
        >
          {/* Top accent bar */}
          <div
            className="h-1 w-full"
            style={{
              background:
                "linear-gradient(90deg, oklch(0.52 0.23 290), oklch(0.65 0.20 310), oklch(0.52 0.23 290))",
            }}
          />

          <div className="px-8 py-10 flex flex-col items-center">
            {/* Lock icon */}
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.52 0.23 290 / 0.25), oklch(0.44 0.24 300 / 0.25))",
                border: "1px solid oklch(0.52 0.23 290 / 0.40)",
              }}
            >
              <svg
                className="w-8 h-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.75}
                style={{ color: "oklch(0.72 0.18 290)" }}
                aria-hidden="true"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </div>

            {/* Branding */}
            <h1
              className="font-display font-bold text-3xl tracking-tight text-white mb-1"
              style={{ letterSpacing: "-0.02em" }}
            >
              CHACK MATE
            </h1>
            <p
              className="text-sm font-medium mb-8"
              style={{ color: "oklch(0.65 0.10 290)" }}
            >
              Admin Access Only
            </p>

            {/* Form */}
            <form
              data-ocid="password_gate.dialog"
              onSubmit={handleSubmit}
              className="w-full space-y-4"
            >
              {/* Password input */}
              <div className="relative">
                <input
                  ref={inputRef}
                  data-ocid="password_gate.input"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="Enter password"
                  className="w-full px-4 py-3 pr-12 rounded-xl text-sm text-white outline-none transition-all"
                  style={{
                    background: "oklch(0.10 0.04 285 / 0.80)",
                    border: error
                      ? "1.5px solid oklch(0.577 0.245 27 / 0.80)"
                      : "1.5px solid oklch(0.52 0.23 290 / 0.35)",
                    caretColor: "oklch(0.72 0.18 290)",
                  }}
                />
                {/* Show/hide toggle */}
                <button
                  type="button"
                  data-ocid="password_gate.toggle"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded transition-colors"
                  style={{ color: "oklch(0.55 0.08 280)" }}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                      aria-hidden="true"
                    >
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                      aria-hidden="true"
                    >
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>

              {/* Error message */}
              {error && (
                <div
                  data-ocid="password_gate.error_state"
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs"
                  style={{
                    background: "oklch(0.577 0.245 27 / 0.12)",
                    border: "1px solid oklch(0.577 0.245 27 / 0.30)",
                    color: "oklch(0.78 0.14 27)",
                  }}
                >
                  <svg
                    className="w-3.5 h-3.5 flex-shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  {error}
                </div>
              )}

              {/* Unlock button */}
              <button
                type="submit"
                data-ocid="password_gate.submit_button"
                className="w-full py-3 rounded-xl font-semibold text-sm text-white transition-all hover:brightness-110 active:scale-[0.98]"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.52 0.23 290), oklch(0.44 0.24 300))",
                  boxShadow: "0 4px 20px -4px oklch(0.52 0.23 290 / 0.50)",
                }}
              >
                <span className="flex items-center justify-center gap-2">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                    aria-hidden="true"
                  >
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  Unlock Site
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Shake keyframe */}
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          15%       { transform: translateX(-8px); }
          30%       { transform: translateX(8px); }
          45%       { transform: translateX(-6px); }
          60%       { transform: translateX(6px); }
          75%       { transform: translateX(-3px); }
          90%       { transform: translateX(3px); }
        }
      `}</style>
    </div>
  );
}
