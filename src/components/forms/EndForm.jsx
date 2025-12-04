import { useState, useEffect } from 'react';
import useWorkflowStore from '../../store/useWorkflowStore';

const EndForm = ({ nodeId, nodeData }) => {
  const updateNode = useWorkflowStore((state) => state.updateNode);
  const [endMessage, setEndMessage] = useState(nodeData?.endMessage || '');
  const [summaryFlag, setSummaryFlag] = useState(nodeData?.summaryFlag || false);

  useEffect(() => {
    updateNode(nodeId, { endMessage, summaryFlag });
  }, [endMessage, summaryFlag, nodeId, updateNode]);

  return (
    <div style={{ padding: '16px' }}>
      <h3 style={{ marginBottom: '16px', fontSize: '16px', fontWeight: '600' }}>End Node</h3>

      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
          End Message
        </label>
        <input
          type="text"
          value={endMessage}
          onChange={(e) => setEndMessage(e.target.value)}
          placeholder="Enter completion message"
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
        <label
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '14px',
            fontWeight: '500',
            cursor: 'pointer',
          }}
        >
          <input
            type="checkbox"
            checked={summaryFlag}
            onChange={(e) => setSummaryFlag(e.target.checked)}
            style={{ width: '18px', height: '18px', cursor: 'pointer' }}
          />
          Generate Summary
        </label>
        <p style={{ marginTop: '4px', fontSize: '12px', color: '#6b7280' }}>
          Enable to generate a summary report when workflow completes
        </p>
      </div>
    </div>
  );
};

export default EndForm;
