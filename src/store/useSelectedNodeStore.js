import { create } from 'zustand';

const useSelectedNodeStore = create((set) => ({
  selectedNodeId: null,
  setSelectedNodeId: (nodeId) => set({ selectedNodeId: nodeId }),
  clearSelection: () => set({ selectedNodeId: null }),
}));

export default useSelectedNodeStore;
