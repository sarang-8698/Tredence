export const validateWorkflow = (nodes, edges) => {
  const errors = [];
  const warnings = [];

  // Check for start node
  const startNodes = nodes.filter((node) => node.type === 'start');
  if (startNodes.length === 0) {
    errors.push('Workflow must have at least one Start node');
  } else if (startNodes.length > 1) {
    warnings.push('Multiple Start nodes found. Consider having only one.');
  }

  // Check for end node
  const endNodes = nodes.filter((node) => node.type === 'end');
  if (endNodes.length === 0) {
    errors.push('Workflow must have at least one End node');
  }

  // Check for disconnected nodes
  const connectedNodeIds = new Set();
  edges.forEach((edge) => {
    connectedNodeIds.add(edge.source);
    connectedNodeIds.add(edge.target);
  });

  const disconnectedNodes = nodes.filter(
    (node) => !connectedNodeIds.has(node.id) && node.type !== 'start' && node.type !== 'end'
  );
  if (disconnectedNodes.length > 0) {
    warnings.push(`${disconnectedNodes.length} node(s) are not connected to the workflow`);
  }

  // Check for cycles (basic detection)
  const hasCycle = detectCycle(nodes, edges);
  if (hasCycle) {
    warnings.push('Workflow contains cycles. Ensure this is intentional.');
  }

  // Validate required fields
  nodes.forEach((node) => {
    if (node.type === 'task' && !node.data?.title) {
      const nodeLabel = node.data?.title || 'Untitled Task';
      errors.push(`Task node "${nodeLabel}" (${node.id.substring(0, 8)}...) is missing required field: title. Click the node to configure it.`);
    }
    if (node.type === 'approval' && !node.data?.approverRole) {
      warnings.push(`Approval node "${node.data?.title || node.id.substring(0, 8)}..." should have an approver role configured.`);
    }
    if (node.type === 'automated' && !node.data?.action) {
      const nodeLabel = node.data?.title || 'Untitled Automated';
      errors.push(`Automated node "${nodeLabel}" (${node.id.substring(0, 8)}...) must have an action selected. Click the node to configure it.`);
    }
  });

  // Identify nodes with errors for highlighting
  const nodesWithErrors = [];
  nodes.forEach((node) => {
    if (node.type === 'task' && !node.data?.title) {
      nodesWithErrors.push(node.id);
    }
    if (node.type === 'automated' && !node.data?.action) {
      nodesWithErrors.push(node.id);
    }
  });

  return { 
    errors, 
    warnings, 
    isValid: errors.length === 0,
    nodesWithErrors, // IDs of nodes that have validation errors
  };
};

const detectCycle = (nodes, edges) => {
  const graph = new Map();
  nodes.forEach((node) => graph.set(node.id, []));
  edges.forEach((edge) => {
    graph.get(edge.source).push(edge.target);
  });

  const visited = new Set();
  const recStack = new Set();

  const dfs = (nodeId) => {
    if (recStack.has(nodeId)) return true;
    if (visited.has(nodeId)) return false;

    visited.add(nodeId);
    recStack.add(nodeId);

    const neighbors = graph.get(nodeId) || [];
    for (const neighbor of neighbors) {
      if (dfs(neighbor)) return true;
    }

    recStack.delete(nodeId);
    return false;
  };

  for (const nodeId of graph.keys()) {
    if (!visited.has(nodeId) && dfs(nodeId)) {
      return true;
    }
  }

  return false;
};
