import { create } from 'zustand';

const useWorkflowStore = create((set, get) => ({
  nodes: [],
  edges: [],
  history: [],
  historyIndex: -1,

  // Node operations
  addNode: (node) => {
    const newNodes = [...get().nodes, node];
    set({ nodes: newNodes });
    get().saveHistory();
  },

  updateNode: (nodeId, data) => {
    const newNodes = get().nodes.map((node) =>
      node.id === nodeId ? { ...node, data: { ...node.data, ...data } } : node
    );
    set({ nodes: newNodes });
    get().saveHistory();
  },

  deleteNode: (nodeId) => {
    const newNodes = get().nodes.filter((node) => node.id !== nodeId);
    const newEdges = get().edges.filter(
      (edge) => edge.source !== nodeId && edge.target !== nodeId
    );
    set({ nodes: newNodes, edges: newEdges });
    get().saveHistory();
  },

  setNodes: (nodes) => {
    set({ nodes });
    get().saveHistory();
  },

  // Edge operations
  addEdge: (edge) => {
    const newEdges = [...get().edges, edge];
    set({ edges: newEdges });
    get().saveHistory();
  },

  deleteEdge: (edgeId) => {
    const newEdges = get().edges.filter((edge) => edge.id !== edgeId);
    set({ edges: newEdges });
    get().saveHistory();
  },

  setEdges: (edges) => {
    set({ edges });
    get().saveHistory();
  },

  // History operations
  saveHistory: () => {
    const state = { nodes: get().nodes, edges: get().edges };
    const history = get().history.slice(0, get().historyIndex + 1);
    history.push(JSON.parse(JSON.stringify(state)));
    set({ history, historyIndex: history.length - 1 });
  },

  undo: () => {
    const { history, historyIndex } = get();
    if (historyIndex > 0) {
      const prevState = history[historyIndex - 1];
      set({
        nodes: prevState.nodes,
        edges: prevState.edges,
        historyIndex: historyIndex - 1,
      });
    }
  },

  redo: () => {
    const { history, historyIndex } = get();
    if (historyIndex < history.length - 1) {
      const nextState = history[historyIndex + 1];
      set({
        nodes: nextState.nodes,
        edges: nextState.edges,
        historyIndex: historyIndex + 1,
      });
    }
  },

  // Reset
  reset: () => {
    set({ nodes: [], edges: [], history: [], historyIndex: -1 });
  },
}));

export default useWorkflowStore;
