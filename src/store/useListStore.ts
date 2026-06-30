import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ListedProfile } from "@/types";

interface ListStore {
  /** Profiles saved to "My List" */
  list: ListedProfile[];
  /** Whether the sidebar drawer is open */
  drawerOpen: boolean;

  addToList: (profile: ListedProfile) => void;
  removeFromList: (userId: string) => void;
  isInList: (userId: string) => boolean;
  toggleDrawer: () => void;
  setDrawerOpen: (open: boolean) => void;
  clearList: () => void;
}

export const useListStore = create<ListStore>()(
  persist(
    (set, get) => ({
      list: [],
      drawerOpen: false,

      addToList: (profile) => {
        const { list } = get();
        const alreadyAdded = list.some((p) => p.user_id === profile.user_id);
        if (alreadyAdded) return;
        set({ list: [...list, profile] });
      },

      removeFromList: (userId) => {
        set({ list: get().list.filter((p) => p.user_id !== userId) });
      },

      isInList: (userId) => get().list.some((p) => p.user_id === userId),

      toggleDrawer: () => set({ drawerOpen: !get().drawerOpen }),

      setDrawerOpen: (open) => set({ drawerOpen: open }),

      clearList: () => set({ list: [] }),
    }),
    {
      name: "influencer-list",
      // Only persist the list, not UI state
      partialize: (state) => ({ list: state.list }),
    }
  )
);
