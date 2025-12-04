import { useCallback } from 'react';
import useWorkflowStore from '../../store/useWorkflowStore';
import { getDefaultNodeData, getNodePosition } from '../../utils/defaultNodes';

const nodeTypes = [
  { type: 'start', label: 'Start', color: '#10b981', icon: '▶' },
  { type: 'task', label: 'Task', color: '#8b5cf6', icon: '✓' },
  { type: 'approval', label: 'Approval', color: '#3b82f6', icon: '✓' },
  { type: 'automated', label: 'Automated', color: '#eab308', icon: '⚡' },
  { type: 'end', label: 'End', color: '#ef4444', icon: '■' },
];

const Sidebar = () => {
  const addNode = useWorkflowStore((state) => state.addNode);
  const nodes = useWorkflowStore((state) => state.nodes);

  const onDragStart = useCallback(
    (event, nodeType) => {
      event.dataTransfer.setData('application/reactflow', nodeType);
      event.dataTransfer.effectAllowed = 'move';
    },
    []
  );

  const handleAddNode = (type) => {
    const nodeData = getDefaultNodeData(type);
    const position = getNodePosition(nodes.length);
    const newNode = {
      id: nodeData.id,
      type,
      position,
      data: nodeData,
    };
    addNode(newNode);
  };

  return (
    <div
      style={{
        width: '240px',
        background: 'white',
        borderRight: '1px solid #e5e7eb',
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        height: '100%',
        overflow: 'auto',
      }}
    >
      <div style={{ marginBottom: '8px' }}>
        <h2 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '4px' }}>
          Node Types
        </h2>
        <p style={{ fontSize: '12px', color: '#6b7280' }}>
          Drag to canvas or click to add
        </p>
      </div>

      {nodeTypes.map((nodeType) => (
        <div
          key={nodeType.type}
          draggable
          onDragStart={(e) => onDragStart(e, nodeType.type)}
          onClick={() => handleAddNode(nodeType.type)}
          style={{
            padding: '12px',
            background: '#f9fafb',
            border: `2px solid ${nodeType.color}20`,
            borderRadius: '8px',
            cursor: 'grab',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = `${nodeType.color}10`;
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = `0 4px 12px ${nodeType.color}30`;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = '#f9fafb';
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          <div
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '8px',
              background: nodeType.color,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '18px',
              fontWeight: '600',
            }}
          >
            {nodeType.icon}
          </div>
          <div>
            <div style={{ fontWeight: '600', fontSize: '14px', color: '#1f2937' }}>
              {nodeType.label}
            </div>
            <div style={{ fontSize: '11px', color: '#6b7280' }}>
              {nodeType.type}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Sidebar;
