// Simulation API client functions

export const fetchAutomations = async () => {
  const response = await fetch('/api/automations');
  if (!response.ok) {
    throw new Error('Failed to fetch automations');
  }
  return response.json();
};

export const simulateWorkflow = async (nodes, edges) => {
  const response = await fetch('/api/simulate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ nodes, edges }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to simulate workflow');
  }

  return response.json();
};
