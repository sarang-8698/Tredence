import { Handle, Position } from 'reactflow';

const ApprovalNode = ({ data, selected }) => {
  return (
    <div
      className={`approval-node ${selected ? 'selected' : ''}`}
      style={{
        background: 'white',
        borderRadius: '12px',
        padding: '16px',
        minWidth: '200px',
        boxShadow: selected
          ? '0 8px 24px rgba(59, 130, 246, 0.3)'
          : '0 4px 12px rgba(0, 0, 0, 0.1)',
        border: selected ? '2px solid #3b82f6' : '2px solid #e5e7eb',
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
            background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '16px',
            fontWeight: '600',
          }}
        >
          ✓
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: '600', fontSize: '14px', color: '#1f2937' }}>
            {data?.title || 'Approval Required'}
          </div>
          <div style={{ fontSize: '11px', color: '#6b7280', marginTop: '2px' }}>APPROVAL</div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {data?.approverRole && (
          <div
            style={{
              padding: '8px',
              background: '#eff6ff',
              borderRadius: '8px',
              fontSize: '12px',
              color: '#1e40af',
            }}
          >
            <div style={{ fontWeight: '500', marginBottom: '4px' }}>Approver Role</div>
            <div>{data.approverRole}</div>
          </div>
        )}
        {data?.autoApproveThreshold !== undefined && data.autoApproveThreshold > 0 && (
          <div
            style={{
              padding: '8px',
              background: '#f0fdf4',
              borderRadius: '8px',
              fontSize: '12px',
              color: '#166534',
            }}
          >
            <div style={{ fontWeight: '500', marginBottom: '4px' }}>Auto-Approve Threshold</div>
            <div>{data.autoApproveThreshold}</div>
          </div>
        )}
      </div>

      <Handle type="target" position={Position.Top} style={{ background: '#3b82f6' }} />
      <Handle type="source" position={Position.Bottom} style={{ background: '#3b82f6' }} />
    </div>
  );
};

export default ApprovalNode;
