import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface CompareState {
  selectedCollegeIds: number[];
  toggleSelection: (collegeId: number) => void;
  clearSelection: () => void;
}

export const useCompareStore = create<CompareState>()(
  persist(
    (set, get) => ({
      selectedCollegeIds: [],
      toggleSelection: (collegeId) => {
        const selectedCollegeIds = get().selectedCollegeIds;
        const isSelected = selectedCollegeIds.includes(collegeId);
        set({
          selectedCollegeIds: isSelected
            ? selectedCollegeIds.filter((id) => id !== collegeId)
            : [...selectedCollegeIds, collegeId].slice(-3)
        });
      },
      clearSelection: () => set({ selectedCollegeIds: [] })
    }),
    {
      name: 'college-compare-store',
      getStorage: () => (typeof window !== 'undefined' ? window.localStorage : undefined)
    }
  )
);
