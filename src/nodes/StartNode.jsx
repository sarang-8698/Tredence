import { Handle, Position } from "reactflow";

const StartNode = ({ data, selected }) => {
  return (
    <div
      className={`start-node ${selected ? "selected" : ""}`}
      style={{
        background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
        borderRadius: "12px",
        padding: "16px",
        minWidth: "180px",
        boxShadow: selected
          ? "0 8px 24px rgba(16, 185, 129, 0.3)"
          : "0 4px 12px rgba(0, 0, 0, 0.1)",
        border: selected ? "2px solid #10b981" : "2px solid transparent",
        color: "white",
        transition: "all 0.2s ease",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          marginBottom: "8px",
        }}
      >
        <div
          style={{
            width: "24px",
            height: "24px",
            borderRadius: "50%",
            background: "rgba(255, 255, 255, 0.2)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "14px",
          }}
        >
          ▶
        </div>
        <div style={{ fontWeight: "600", fontSize: "14px" }}>START</div>
      </div>
      <div style={{ fontSize: "13px", opacity: 0.9 }}>
        {data?.startTitle || "Start Process"}
      </div>
      {data?.metadata && Object.keys(data.metadata).length > 0 && (
        <div
          style={{
            marginTop: "8px",
            padding: "4px 8px",
            background: "rgba(255, 255, 255, 0.15)",
            borderRadius: "6px",
            fontSize: "11px",
          }}
        >
          {Object.keys(data.metadata).length} metadata field(s)
        </div>
      )}
      <Handle
        type="source"
        position={Position.Bottom}
        style={{ background: "#10b981" }}
      />
    </div>
  );
};

export default StartNode;
