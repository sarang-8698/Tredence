import { Handle, Position } from 'reactflow';

const EndNode = ({ data, selected }) => {
  return (
    <div
      className={`end-node ${selected ? 'selected' : ''}`}
      style={{
        background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
        borderRadius: '12px',
        padding: '16px',
        minWidth: '180px',
        boxShadow: selected
          ? '0 8px 24px rgba(239, 68, 68, 0.3)'
          : '0 4px 12px rgba(0, 0, 0, 0.1)',
        border: selected ? '2px solid #ef4444' : '2px solid transparent',
        color: 'white',
        transition: 'all 0.2s ease',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
        <div
          style={{
            width: '24px',
            height: '24px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '14px',
          }}
        >
          ■
        </div>
        <div style={{ fontWeight: '600', fontSize: '14px' }}>END</div>
      </div>
      <div style={{ fontSize: '13px', opacity: 0.9 }}>
        {data?.endMessage || 'Process Complete'}
      </div>
      {data?.summaryFlag && (
        <div
          style={{
            marginTop: '8px',
            padding: '4px 8px',
            background: 'rgba(255, 255, 255, 0.15)',
            borderRadius: '6px',
            fontSize: '11px',
          }}
        >
          Summary enabled
        </div>
      )}
      <Handle type="target" position={Position.Top} style={{ background: '#ef4444' }} />
    </div>
  );
};

export default EndNode;
