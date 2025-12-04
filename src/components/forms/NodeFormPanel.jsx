import { useEffect } from "react";
import useSelectedNodeStore from "../../store/useSelectedNodeStore";
import useWorkflowStore from "../../store/useWorkflowStore";
import StartForm from "./StartForm";
import TaskForm from "./TaskForm";
import ApprovalForm from "./ApprovalForm";
import AutomatedForm from "./AutomatedForm";
import EndForm from "./EndForm";

const NodeFormPanel = () => {
  const selectedNodeId = useSelectedNodeStore((state) => state.selectedNodeId);
  const nodes = useWorkflowStore((state) => state.nodes);
  const deleteNode = useWorkflowStore((state) => state.deleteNode);
  const clearSelection = useSelectedNodeStore((state) => state.clearSelection);

  const selectedNode = nodes.find((node) => node.id === selectedNodeId);

  if (!selectedNode) {
    return (
      <div
        style={{
          width: "320px",
          background: "white",
          borderLeft: "1px solid #e5e7eb",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#6b7280",
          fontSize: "14px",
        }}
      >
        Select a node to edit
      </div>
    );
  }

  const renderForm = () => {
    switch (selectedNode.type) {
      case "start":
        return (
          <StartForm nodeId={selectedNode.id} nodeData={selectedNode.data} />
        );
      case "task":
        return (
          <TaskForm nodeId={selectedNode.id} nodeData={selectedNode.data} />
        );
      case "approval":
        return (
          <ApprovalForm nodeId={selectedNode.id} nodeData={selectedNode.data} />
        );
      case "automated":
        return (
          <AutomatedForm
            nodeId={selectedNode.id}
            nodeData={selectedNode.data}
          />
        );
      case "end":
        return (
          <EndForm nodeId={selectedNode.id} nodeData={selectedNode.data} />
        );
      default:
        return <div>Unknown node type</div>;
    }
  };

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this node?")) {
      deleteNode(selectedNode.id);
      clearSelection();
    }
  };

  return (
    <div
      style={{
        width: "320px",
        background: "white",
        borderLeft: "1px solid #e5e7eb",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        overflow: "auto",
      }}
    >
      <div
        style={{
          padding: "16px",
          borderBottom: "1px solid #e5e7eb",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <div
            style={{ fontWeight: "600", fontSize: "16px", marginBottom: "4px" }}
          >
            {selectedNode.type.charAt(0).toUpperCase() +
              selectedNode.type.slice(1)}{" "}
            Node
          </div>
          <div style={{ fontSize: "12px", color: "#6b7280" }}>
            ID: {selectedNode.id}
          </div>
        </div>
        <button
          onClick={handleDelete}
          style={{
            padding: "6px 12px",
            background: "#ef4444",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "12px",
          }}
        >
          Delete
        </button>
      </div>
      <div style={{ flex: 1, overflow: "auto" }}>{renderForm()}</div>
    </div>
  );
};

export default NodeFormPanel;
