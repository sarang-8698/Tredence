import { Handle, Position } from 'reactflow';

const AutomatedNode = ({ data, selected }) => {
  return (
    <div
      className={`automated-node ${selected ? 'selected' : ''}`}
      style={{
        background: 'white',
        borderRadius: '12px',
        padding: '16px',
        minWidth: '200px',
        boxShadow: selected
          ? '0 8px 24px rgba(234, 179, 8, 0.3)'
          : '0 4px 12px rgba(0, 0, 0, 0.1)',
        border: selected ? '2px solid #eab308' : '2px solid #e5e7eb',
        transition: 'all 0.2s ease',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '12px',
          paddingBottom: '12px',
          borderBottom: '1px solid #e5e7eb',
        }}
      >
        <div
          style={{
            width: '32px',
            height: '32px',
            borderRadius: '8px',
            background: 'linear-gradient(135deg, #eab308 0%, #ca8a04 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '16px',
            fontWeight: '600',
          }}
        >
          ⚡
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: '600', fontSize: '14px', color: '#1f2937' }}>
            {data?.title || 'Automated Action'}
          </div>
          <div style={{ fontSize: '11px', color: '#6b7280', marginTop: '2px' }}>AUTOMATED</div>
        </div>
      </div>

      {data?.action && (
        <div
          style={{
            padding: '8px',
            background: '#fef9c3',
            borderRadius: '8px',
            fontSize: '12px',
            color: '#854d0e',
            marginBottom: '8px',
          }}
        >
          <div style={{ fontWeight: '500', marginBottom: '4px' }}>Action</div>
          <div>{data.action}</div>
        </div>
      )}

      {data?.params && Object.keys(data.params).length > 0 && (
        <div
          style={{
            padding: '4px 8px',
            background: '#fef3c7',
            borderRadius: '6px',
            fontSize: '11px',
            color: '#92400e',
            display: 'inline-block',
          }}
        >
          {Object.keys(data.params).length} parameter(s)
        </div>
      )}

      <Handle type="target" position={Position.Top} style={{ background: '#eab308' }} />
      <Handle type="source" position={Position.Bottom} style={{ background: '#eab308' }} />
    </div>
  );
};

export default AutomatedNode;
