export const getDefaultNodeData = (type) => {
  const baseData = {
    id: `node-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
  };

  switch (type) {
    case 'start':
      return {
        ...baseData,
        startTitle: 'Start Process',
        metadata: {},
      };
    case 'task':
      return {
        ...baseData,
        title: '',
        description: '',
        assignee: '',
        dueDate: '',
        customFields: {},
      };
    case 'approval':
      return {
        ...baseData,
        title: 'Approval Required',
        approverRole: '',
        autoApproveThreshold: 0,
      };
    case 'automated':
      return {
        ...baseData,
        title: 'Automated Action',
        action: '',
        params: {},
      };
    case 'end':
      return {
        ...baseData,
        endMessage: 'Process Complete',
        summaryFlag: false,
      };
    default:
      return baseData;
  }
};

export const getNodePosition = (index) => {
  const x = 250 + (index % 3) * 300;
  const y = 100 + Math.floor(index / 3) * 200;
  return { x, y };
};
