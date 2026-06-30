import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { useListStore } from "@/store/useListStore";
import { MyListDrawer } from "./MyListDrawer";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { list, toggleDrawer } = useListStore();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <header className="sticky top-0 z-30 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded-lg"
          >
            <div className="w-7 h-7 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-lg flex items-center justify-center shadow-sm">
              <svg
                className="w-4 h-4 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <span className="text-sm font-bold text-gray-900 tracking-tight">
              Influencer<span className="text-violet-600">Search</span>
            </span>
          </Link>

          {/* My List button */}
          <button
            type="button"
            onClick={toggleDrawer}
            aria-label={`Open my list (${list.length} profiles)`}
            className="
              relative inline-flex items-center gap-2 px-3.5 py-2 rounded-xl
              text-sm font-medium text-gray-700 border border-gray-200 bg-white
              hover:bg-violet-50 hover:border-violet-300 hover:text-violet-700
              transition-all duration-200
              focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500
            "
          >
            <svg
              className="w-4 h-4"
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
            My List
            {list.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 bg-violet-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {list.length}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Page content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        {children}
      </main>

      {/* My List Drawer */}
      <MyListDrawer />
    </div>
  );
}
