import { Handle, Position } from "reactflow";

const TaskNode = ({ data, selected }) => {
  return (
    <div
      className={`task-node ${selected ? "selected" : ""}`}
      style={{
        background: "white",
        borderRadius: "12px",
        padding: "16px",
        minWidth: "200px",
        boxShadow: selected
          ? "0 8px 24px rgba(139, 92, 246, 0.3)"
          : "0 4px 12px rgba(0, 0, 0, 0.1)",
        border: selected ? "2px solid #8b5cf6" : "2px solid #e5e7eb",
        transition: "all 0.2s ease",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          marginBottom: "12px",
          paddingBottom: "12px",
          borderBottom: "1px solid #e5e7eb",
        }}
      >
        <div
          style={{
            width: "32px",
            height: "32px",
            borderRadius: "8px",
            background: "linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            fontSize: "16px",
            fontWeight: "600",
          }}
        >
          ✓
        </div>
        <div style={{ flex: 1 }}>
          <div
            style={{ fontWeight: "600", fontSize: "14px", color: "#1f2937" }}
          >
            {data?.title || "Untitled Task"}
          </div>
          <div style={{ fontSize: "11px", color: "#6b7280", marginTop: "2px" }}>
            TASK
          </div>
        </div>
      </div>

      {data?.description && (
        <div
          style={{ fontSize: "12px", color: "#4b5563", marginBottom: "8px" }}
        >
          {data.description.substring(0, 60)}
          {data.description.length > 60 ? "..." : ""}
        </div>
      )}

      <div
        style={{
          display: "flex",
          gap: "8px",
          flexWrap: "wrap",
          marginTop: "8px",
        }}
      >
        {data?.assignee && (
          <div
            style={{
              padding: "4px 8px",
              background: "#f3f4f6",
              borderRadius: "6px",
              fontSize: "11px",
              color: "#6b7280",
            }}
          >
            👤 {data.assignee}
          </div>
        )}
        {data?.dueDate && (
          <div
            style={{
              padding: "4px 8px",
              background: "#fef3c7",
              borderRadius: "6px",
              fontSize: "11px",
              color: "#92400e",
            }}
          >
            📅 {data.dueDate}
          </div>
        )}
        {data?.customFields && Object.keys(data.customFields).length > 0 && (
          <div
            style={{
              padding: "4px 8px",
              background: "#ede9fe",
              borderRadius: "6px",
              fontSize: "11px",
              color: "#6b21a8",
            }}
          >
            +{Object.keys(data.customFields).length} custom
          </div>
        )}
      </div>

      <Handle
        type="target"
        position={Position.Top}
        style={{ background: "#8b5cf6" }}
      />
      <Handle
        type="source"
        position={Position.Bottom}
        style={{ background: "#8b5cf6" }}
      />
    </div>
  );
};

export default TaskNode;
