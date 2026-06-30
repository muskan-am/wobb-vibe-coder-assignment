import { memo } from "react";

interface VerifiedBadgeProps {
  verified: boolean;
  size?: "sm" | "md";
}

export const VerifiedBadge = memo(function VerifiedBadge({
  verified,
  size = "sm",
}: VerifiedBadgeProps) {
  if (!verified) return null;

  const sizeClass = size === "md" ? "w-4 h-4" : "w-3.5 h-3.5";

  return (
    <span
      className="inline-flex items-center justify-center ml-1 align-middle"
      title="Verified account"
      aria-label="Verified"
    >
      <svg
        className={`${sizeClass} text-blue-500`}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
        <path
          d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5l-4.5-4.5 1.41-1.41L10 13.67l7.59-7.59L19 7.5l-9 9z"
          className="opacity-0"
        />
      </svg>
    </span>
  );
});
