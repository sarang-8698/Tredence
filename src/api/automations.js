// Automation actions available for Automated nodes
export const AUTOMATION_ACTIONS = [
  {
    id: 'send_email',
    label: 'Send Email',
    params: ['to', 'subject', 'body'],
    description: 'Send an email notification',
  },
  {
    id: 'generate_doc',
    label: 'Generate Document',
    params: ['template', 'recipient', 'format'],
    description: 'Generate a document from template',
  },
  {
    id: 'update_status',
    label: 'Update Status',
    params: ['status', 'reason'],
    description: 'Update workflow status',
  },
  {
    id: 'notify_slack',
    label: 'Notify Slack',
    params: ['channel', 'message'],
    description: 'Send notification to Slack channel',
  },
  {
    id: 'create_task',
    label: 'Create Task',
    params: ['title', 'assignee', 'priority'],
    description: 'Create a new task in system',
  },
  {
    id: 'archive_record',
    label: 'Archive Record',
    params: ['recordId', 'reason'],
    description: 'Archive a record',
  },
];

export const getAutomationById = (id) => {
  return AUTOMATION_ACTIONS.find((action) => action.id === id);
};
