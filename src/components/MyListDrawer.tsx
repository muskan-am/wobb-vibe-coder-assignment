import { memo, useCallback, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useListStore } from "@/store/useListStore";
import { formatCount } from "@/utils/formatters";
import { getPlatformIcon } from "@/utils/platformConfig";
import { VerifiedBadge } from "./VerifiedBadge";

export const MyListDrawer = memo(function MyListDrawer() {
  const { list, drawerOpen, setDrawerOpen, removeFromList, clearList } =
    useListStore();
  const navigate = useNavigate();

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    if (drawerOpen) window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [drawerOpen, setDrawerOpen]);

  const handleProfileClick = useCallback(
    (username: string, platform: string) => {
      navigate(`/profile/${username}?platform=${platform}`);
      setDrawerOpen(false);
    },
    [navigate, setDrawerOpen]
  );

  return (
    <>
      {/* Backdrop */}
      {drawerOpen && (
        <div
          className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 transition-opacity"
          onClick={() => setDrawerOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Drawer panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="My influencer list"
        className={`
          fixed top-0 right-0 h-full w-80 bg-white shadow-2xl z-50
          flex flex-col transition-transform duration-300 ease-in-out
          ${drawerOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-violet-100 rounded-lg flex items-center justify-center">
              <svg
                className="w-4 h-4 text-violet-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 10h16M4 14h8"
                />
              </svg>
            </div>
            <h2 className="text-sm font-semibold text-gray-900">My List</h2>
            {list.length > 0 && (
              <span className="ml-1 inline-flex items-center justify-center min-w-5 h-5 px-1.5 bg-violet-600 text-white text-xs font-bold rounded-full">
                {list.length}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close list drawer"
            className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto">
          {list.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full px-6 text-center">
              <div className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center mb-4">
                <svg
                  className="w-7 h-7 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <p className="text-sm font-semibold text-gray-700 mb-1">Your list is empty</p>
              <p className="text-xs text-gray-400 leading-relaxed">
                Browse influencers and click "Add" to save them here. Your list persists across sessions.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-gray-50 px-3 py-2">
              {list.map((profile) => (
                <li key={profile.user_id} className="py-3">
                  <div className="flex items-center gap-3">
                    {/* Clickable avatar + name */}
                    <button
                      type="button"
                      onClick={() => handleProfileClick(profile.username, profile.platform)}
                      className="flex items-center gap-3 flex-1 min-w-0 text-left hover:opacity-80 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded-lg"
                    >
                      <div className="relative shrink-0">
                        <img
                          src={profile.picture}
                          alt={profile.fullname}
                          className="w-9 h-9 rounded-full object-cover"
                          loading="lazy"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src =
                              `https://ui-avatars.com/api/?name=${encodeURIComponent(profile.fullname)}&background=8b5cf6&color=fff&size=72`;
                          }}
                        />
                        <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-white flex items-center justify-center shadow">
                          {getPlatformIcon(profile.platform, "w-2.5 h-2.5")}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-0.5 leading-tight">
                          <span className="text-xs font-semibold text-gray-900 truncate">
                            @{profile.username}
                          </span>
                          <VerifiedBadge verified={profile.is_verified} />
                        </div>
                        <p className="text-[11px] text-gray-400 mt-0.5">
                          {formatCount(profile.followers)} followers
                        </p>
                      </div>
                    </button>

                    {/* Remove */}
                    <button
                      type="button"
                      onClick={() => removeFromList(profile.user_id)}
                      aria-label={`Remove ${profile.fullname} from list`}
                      className="shrink-0 w-6 h-6 rounded-md flex items-center justify-center text-gray-300 hover:text-red-500 hover:bg-red-50 transition-colors"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {list.length > 0 && (
          <div className="px-5 py-4 border-t border-gray-100 bg-gray-50">
            <button
              type="button"
              onClick={clearList}
              className="w-full py-2 text-xs font-medium text-red-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
            >
              Clear all ({list.length})
            </button>
          </div>
        )}
      </aside>
    </>
  );
});
