import { useState } from "react";

export default function Input({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  error,
  name,
  showToggle = false, // enables password eye
}) {
  const [reveal, setReveal] = useState(false);
  const isPassword = type === "password";
  const actualType = isPassword && showToggle ? (reveal ? "text" : "password") : type;

  return (
    <div className="w-full text-left space-y-1">
      {label && (
        <label htmlFor={name} className="text-sm font-medium text-gray-700">
          {label}
        </label>
      )}

      <div className="relative">
        <input
          id={name}
          name={name}
          type={actualType}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={[
            "w-full h-11 rounded-md border px-3 pr-10",
            "border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200",
            "outline-none transition-colors",
            error && "border-red-500 focus:ring-red-200"
          ].filter(Boolean).join(" ")}
        />

        {isPassword && showToggle && (
          <button
            type="button"
            onClick={() => setReveal((v) => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
            aria-label={reveal ? "Hide password" : "Show password"}
          >
            {reveal ? (
              // eye open
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            ) : (
              // eye closed
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18M9.88 9.88A3 3 0 0112 9c2.76 0 5 2.24 5 5 0 .73-.2 1.42-.54 2.03M12 17c-5 0-9-5-9-5a17.96 17.96 0 013.14-3.44" />
              </svg>
            )}
          </button>
        )}
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
}
