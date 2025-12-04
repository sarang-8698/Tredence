import { useState, useEffect } from 'react';
import useWorkflowStore from '../../store/useWorkflowStore';

const StartForm = ({ nodeId, nodeData }) => {
  const updateNode = useWorkflowStore((state) => state.updateNode);
  const [startTitle, setStartTitle] = useState(nodeData?.startTitle || '');
  const [metadata, setMetadata] = useState(nodeData?.metadata || {});
  const [newKey, setNewKey] = useState('');
  const [newValue, setNewValue] = useState('');

  useEffect(() => {
    updateNode(nodeId, { startTitle, metadata });
  }, [startTitle, metadata, nodeId, updateNode]);

  const addMetadata = () => {
    if (newKey.trim() && newValue.trim()) {
      setMetadata({ ...metadata, [newKey]: newValue });
      setNewKey('');
      setNewValue('');
    }
  };

  const removeMetadata = (key) => {
    const newMetadata = { ...metadata };
    delete newMetadata[key];
    setMetadata(newMetadata);
  };

  return (
    <div style={{ padding: '16px' }}>
      <h3 style={{ marginBottom: '16px', fontSize: '16px', fontWeight: '600' }}>Start Node</h3>

      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
          Start Title
        </label>
        <input
          type="text"
          value={startTitle}
          onChange={(e) => setStartTitle(e.target.value)}
          placeholder="Enter start title"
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
          Metadata (Key-Value Pairs)
        </label>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
          <input
            type="text"
            value={newKey}
            onChange={(e) => setNewKey(e.target.value)}
            placeholder="Key"
            style={{
              flex: 1,
              padding: '8px 12px',
              border: '1px solid #d1d5db',
              borderRadius: '6px',
              fontSize: '14px',
            }}
          />
          <input
            type="text"
            value={newValue}
            onChange={(e) => setNewValue(e.target.value)}
            placeholder="Value"
            style={{
              flex: 1,
              padding: '8px 12px',
              border: '1px solid #d1d5db',
              borderRadius: '6px',
              fontSize: '14px',
            }}
          />
          <button
            onClick={addMetadata}
            style={{
              padding: '8px 16px',
              background: '#10b981',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px',
            }}
          >
            Add
          </button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {Object.entries(metadata).map(([key, value]) => (
            <div
              key={key}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '8px 12px',
                background: '#f3f4f6',
                borderRadius: '6px',
              }}
            >
              <span style={{ fontSize: '13px' }}>
                <strong>{key}:</strong> {value}
              </span>
              <button
                onClick={() => removeMetadata(key)}
                style={{
                  padding: '4px 8px',
                  background: '#ef4444',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '12px',
                }}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StartForm;
