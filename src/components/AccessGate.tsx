import React, { useState, useEffect } from "react";

interface AccessGateProps {
  children: React.ReactNode;
}

export const AccessGate: React.FC<AccessGateProps> = ({ children }) => {
  const [isAuthorized, setIsAuthorized] = useState<boolean>(false);
  const [passcode, setPasscode] = useState<string>("");
  const [error, setError] = useState<string>("");

  // Define your secret passcode here
  const PRIVATE_PASSCODE = "Mandemcadance@26";

  useEffect(() => {
    // Check if the user already unlocked access in this browser session
    if (sessionStorage.getItem("cadence_demo_authorized") === "true") {
      setIsAuthorized(true);
    }
  }, []);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode.trim() === PRIVATE_PASSCODE) {
      sessionStorage.setItem("cadence_demo_authorized", "true");
      setIsAuthorized(true);
      setError("");
    } else {
      setError("Incorrect access code. Please request access from the owner.");
    }
  };

  // If unauthorized, block the entire UI and show the passcode form
  if (!isAuthorized) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950 p-4 font-sans text-white">
        <form
          onSubmit={handleUnlock}
          className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-2xl"
        >
          <div className="mb-6 text-center">
            <h2 className="text-2xl font-bold tracking-tight text-indigo-400">
              Private Preview Access
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              This Cadence Desk workspace is currently in private preview. Please enter the authorized passcode to continue.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <input
                type="password"
                value={passcode}
                onChange={(e) => {
                  setPasscode(e.target.value);
                  if (error) setError("");
                }}
                placeholder="Enter access passcode..."
                className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                autoFocus
              />
            </div>

            {error && (
              <p className="text-center text-xs font-medium text-rose-400">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition duration-150 hover:bg-indigo-500"
            >
              Unlock Workspace
            </button>
          </div>
        </form>
      </div>
    );
  }

  // Once unlocked, render the full application
  return <>{children}</>;
};