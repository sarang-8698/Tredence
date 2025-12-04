import { useState, useEffect } from 'react';
import useWorkflowStore from '../../store/useWorkflowStore';

const ApprovalForm = ({ nodeId, nodeData }) => {
  const updateNode = useWorkflowStore((state) => state.updateNode);
  const [title, setTitle] = useState(nodeData?.title || '');
  const [approverRole, setApproverRole] = useState(nodeData?.approverRole || '');
  const [autoApproveThreshold, setAutoApproveThreshold] = useState(
    nodeData?.autoApproveThreshold || 0
  );

  useEffect(() => {
    updateNode(nodeId, { title, approverRole, autoApproveThreshold: Number(autoApproveThreshold) });
  }, [title, approverRole, autoApproveThreshold, nodeId, updateNode]);

  return (
    <div style={{ padding: '16px' }}>
      <h3 style={{ marginBottom: '16px', fontSize: '16px', fontWeight: '600' }}>Approval Node</h3>

      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
          Title
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter approval title"
          style={{
            width: '100%',
            padding: '8px 12px',
            border: '1px solid #d1d5db',
            borderRadius: '6px',
            fontSize: '14px',
          }}
        />
      </div>

      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
          Approver Role
        </label>
        <input
          type="text"
          value={approverRole}
          onChange={(e) => setApproverRole(e.target.value)}
          placeholder="e.g., Manager, Director, HR"
          style={{
            width: '100%',
            padding: '8px 12px',
            border: '1px solid #d1d5db',
            borderRadius: '6px',
            fontSize: '14px',
          }}
        />
      </div>

      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
          Auto-Approve Threshold
        </label>
        <input
          type="number"
          value={autoApproveThreshold}
          onChange={(e) => setAutoApproveThreshold(e.target.value)}
          placeholder="0"
          min="0"
          style={{
            width: '100%',
            padding: '8px 12px',
            border: '1px solid #d1d5db',
            borderRadius: '6px',
            fontSize: '14px',
          }}
        />
        <p style={{ marginTop: '4px', fontSize: '12px', color: '#6b7280' }}>
          Auto-approve if value exceeds this threshold (0 = disabled)
        </p>
      </div>
    </div>
  );
};

export default ApprovalForm;
