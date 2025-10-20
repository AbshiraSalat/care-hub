// src/components/Button.jsx
export default function Button({ children, onClick, disabled=false, loading=false, type="button" }) {
  const isDisabled = disabled || loading;
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      className={[
      "inline-flex items-center justify-center",
      "h-11 px-5 rounded-md",
      "bg-blue-600 text-white",
      "hover:bg-blue-700 active:bg-blue-800",
      "hover:scale-[1.01] active:scale-[0.99] transition-transform",
      "focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500",
      "disabled:opacity-50 disabled:cursor-not-allowed",
      "transition-colors"
].join(" ")}

    >
      {loading && (
        <svg className="mr-2 h-4 w-4 animate-spin" viewBox="0 0 24 24" aria-hidden="true">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"/>
        </svg>
      )}
      <span>{loading ? "Loading..." : children}</span>
    </button>
  );
}
