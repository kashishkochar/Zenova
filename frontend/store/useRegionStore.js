import { create } from 'zustand';

// Stores the selected region globally.
// Any component can read or set it without prop drilling.
const useRegionStore = create((set) => ({
  region: null, // null | 'india' | 'australia'
  setRegion: (region) => set({ region }),
}));

export default useRegionStore;
