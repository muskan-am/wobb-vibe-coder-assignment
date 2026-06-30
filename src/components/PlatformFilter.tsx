import { memo } from "react";
import type { Platform } from "@/types";
import { PLATFORMS, getPlatformLabel } from "@/utils/dataHelpers";
import { getPlatformIcon } from "@/utils/platformConfig";

interface PlatformFilterProps {
  selected: Platform;
  onChange: (platform: Platform) => void;
}

export const PlatformFilter = memo(function PlatformFilter({
  selected,
  onChange,
}: PlatformFilterProps) {
  return (
    <div className="flex gap-2 flex-wrap" role="group" aria-label="Filter by platform">
      {PLATFORMS.map((p) => {
        const isActive = selected === p;
        return (
          <button
            key={p}
            type="button"
            onClick={() => onChange(p)}
            aria-pressed={isActive}
            className={`
              inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium
              border transition-all duration-200 cursor-pointer
              focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2
              ${
                isActive
                  ? "bg-violet-600 text-white border-violet-600 shadow-md shadow-violet-200"
                  : "bg-white text-gray-600 border-gray-200 hover:border-violet-300 hover:text-violet-600 hover:bg-violet-50"
              }
            `}
          >
            <span className={isActive ? "text-white" : "text-current"}>
              {getPlatformIcon(p, "w-4 h-4")}
            </span>
            {getPlatformLabel(p)}
          </button>
        );
      })}
    </div>
  );
});
