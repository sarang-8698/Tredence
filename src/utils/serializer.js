export const exportWorkflow = (nodes, edges) => {
  return JSON.stringify(
    {
      nodes: nodes.map((node) => ({
        id: node.id,
        type: node.type,
        position: node.position,
        data: node.data,
      })),
      edges: edges.map((edge) => ({
        id: edge.id,
        source: edge.source,
        target: edge.target,
        sourceHandle: edge.sourceHandle,
        targetHandle: edge.targetHandle,
      })),
    },
    null,
    2
  );
};

export const importWorkflow = (jsonString) => {
  try {
    const data = JSON.parse(jsonString);
    return {
      nodes: data.nodes || [],
      edges: data.edges || [],
    };
  } catch (error) {
    throw new Error('Invalid JSON format');
  }
};

export const downloadWorkflow = (nodes, edges, filename = 'workflow.json') => {
  const json = exportWorkflow(nodes, edges);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};
