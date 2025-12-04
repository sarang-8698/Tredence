import { useState } from "react";
import useWorkflowStore from "../../store/useWorkflowStore";
import { simulateWorkflow } from "../../api/simulate";
import { validateWorkflow } from "../../utils/validators";
import {
  exportWorkflow,
  downloadWorkflow,
  importWorkflow,
} from "../../utils/serializer";

const WorkflowTester = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [executionLog, setExecutionLog] = useState([]);
  const [validation, setValidation] = useState(null);
  const [importError, setImportError] = useState(null);
  const nodes = useWorkflowStore((state) => state.nodes);
  const edges = useWorkflowStore((state) => state.edges);
  const setNodes = useWorkflowStore((state) => state.setNodes);
  const setEdges = useWorkflowStore((state) => state.setEdges);

  const handleValidate = () => {
    const result = validateWorkflow(nodes, edges);
    setValidation(result);
  };

  const handleSimulate = async () => {
    setIsRunning(true);
    setExecutionLog([]);
    setValidation(null);

    try {
      const result = await simulateWorkflow(nodes, edges);
      setExecutionLog(result.executionLog || []);
      setValidation({
        errors: [],
        warnings: [],
        isValid: true,
        summary: result.summary,
      });
    } catch (error) {
      setExecutionLog([
        {
          step: 0,
          message: `Error: ${error.message}`,
          status: "error",
          timestamp: new Date().toISOString(),
        },
      ]);
      setValidation({
        errors: [error.message],
        warnings: [],
        isValid: false,
      });
    } finally {
      setIsRunning(false);
    }
  };

  const handleExport = () => {
    downloadWorkflow(nodes, edges);
  };

  const handleImport = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const workflow = importWorkflow(e.target.result);
        setNodes(workflow.nodes);
        setEdges(workflow.edges);
        setImportError(null);
        alert("Workflow imported successfully!");
      } catch (error) {
        setImportError(error.message);
      }
    };
    reader.readAsText(file);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "success":
        return "#10b981";
      case "warning":
        return "#eab308";
      case "error":
        return "#ef4444";
      default:
        return "#6b7280";
    }
  };

  if (!isOpen) {
    return (
      <div
        style={{
          position: "fixed",
          bottom: "0",
          left: "0",
          right: "0",
          height: "48px",
          background: "white",
          borderTop: "1px solid #e5e7eb",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000,
        }}
      >
        <button
          onClick={() => setIsOpen(true)}
          style={{
            padding: "8px 16px",
            background: "#3b82f6",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "14px",
            fontWeight: "500",
          }}
        >
          Open Workflow Tester
        </button>
      </div>
    );
  }

  return (
    <div
      style={{
        position: "fixed",
        bottom: "0",
        left: "0",
        right: "0",
        height: "400px",
        background: "white",
        borderTop: "1px solid #e5e7eb",
        display: "flex",
        flexDirection: "column",
        zIndex: 1000,
        boxShadow: "0 -4px 12px rgba(0, 0, 0, 0.1)",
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
        <h3 style={{ fontSize: "16px", fontWeight: "600" }}>Workflow Tester</h3>
        <div style={{ display: "flex", gap: "8px" }}>
          <button
            onClick={handleValidate}
            style={{
              padding: "6px 12px",
              background: "#f3f4f6",
              border: "1px solid #d1d5db",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "13px",
            }}
          >
            Validate
          </button>
          <button
            onClick={handleSimulate}
            disabled={isRunning}
            style={{
              padding: "6px 12px",
              background: isRunning ? "#9ca3af" : "#10b981",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: isRunning ? "not-allowed" : "pointer",
              fontSize: "13px",
            }}
          >
            {isRunning ? "Running..." : "Run Simulation"}
          </button>
          <button
            onClick={handleExport}
            style={{
              padding: "6px 12px",
              background: "#3b82f6",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "13px",
            }}
          >
            Export JSON
          </button>
          <label
            style={{
              padding: "6px 12px",
              background: "#8b5cf6",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "13px",
            }}
          >
            Import JSON
            <input
              type="file"
              accept=".json"
              onChange={handleImport}
              style={{ display: "none" }}
            />
          </label>
          <button
            onClick={() => setIsOpen(false)}
            style={{
              padding: "6px 12px",
              background: "#ef4444",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "13px",
            }}
          >
            Close
          </button>
        </div>
      </div>

      <div
        style={{
          flex: 1,
          overflow: "auto",
          padding: "16px",
          display: "flex",
          gap: "16px",
        }}
      >
        <div style={{ flex: 1 }}>
          <h4
            style={{
              marginBottom: "12px",
              fontSize: "14px",
              fontWeight: "600",
            }}
          >
            Execution Log
          </h4>
          {executionLog.length === 0 ? (
            <div style={{ color: "#6b7280", fontSize: "13px" }}>
              No execution log. Run simulation to see results.
            </div>
          ) : (
            <div
              style={{ display: "flex", flexDirection: "column", gap: "8px" }}
            >
              {executionLog.map((log, index) => (
                <div
                  key={index}
                  style={{
                    padding: "12px",
                    background: "#f9fafb",
                    borderRadius: "6px",
                    borderLeft: `4px solid ${getStatusColor(log.status)}`,
                  }}
                >
                  <div style={{ fontSize: "13px", color: "#1f2937" }}>
                    {log.message}
                  </div>
                  <div
                    style={{
                      fontSize: "11px",
                      color: "#6b7280",
                      marginTop: "4px",
                    }}
                  >
                    {new Date(log.timestamp).toLocaleTimeString()}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div
          style={{
            width: "300px",
            borderLeft: "1px solid #e5e7eb",
            paddingLeft: "16px",
          }}
        >
          <h4
            style={{
              marginBottom: "12px",
              fontSize: "14px",
              fontWeight: "600",
            }}
          >
            Validation Results
          </h4>
          {validation ? (
            <div
              style={{ display: "flex", flexDirection: "column", gap: "12px" }}
            >
              {validation.errors.length > 0 && (
                <div
                  style={{
                    padding: "10px",
                    background: "#fef2f2",
                    borderRadius: "6px",
                    border: "1px solid #fecaca",
                    fontSize: "12px",
                    color: "#991b1b",
                    marginBottom: "8px",
                  }}
                >
                  <strong>⚠️ Fix Required:</strong> These errors must be fixed
                  before running the simulation. Click on the nodes mentioned
                  below to configure them in the right panel.
                </div>
              )}
              {validation.errors.length > 0 && (
                <div>
                  <div
                    style={{
                      fontSize: "13px",
                      fontWeight: "600",
                      color: "#ef4444",
                      marginBottom: "8px",
                    }}
                  >
                    Errors ({validation.errors.length})
                  </div>
                  {validation.errors.map((error, index) => (
                    <div
                      key={index}
                      style={{
                        padding: "8px",
                        background: "#fef2f2",
                        borderRadius: "6px",
                        fontSize: "12px",
                        color: "#991b1b",
                        marginBottom: "4px",
                      }}
                    >
                      {error}
                    </div>
                  ))}
                </div>
              )}
              {validation.warnings.length > 0 && (
                <div>
                  <div
                    style={{
                      fontSize: "13px",
                      fontWeight: "600",
                      color: "#eab308",
                      marginBottom: "8px",
                    }}
                  >
                    Warnings ({validation.warnings.length})
                  </div>
                  {validation.warnings.map((warning, index) => (
                    <div
                      key={index}
                      style={{
                        padding: "8px",
                        background: "#fefce8",
                        borderRadius: "6px",
                        fontSize: "12px",
                        color: "#854d0e",
                        marginBottom: "4px",
                      }}
                    >
                      {warning}
                    </div>
                  ))}
                </div>
              )}
              {validation.isValid && validation.errors.length === 0 && (
                <div
                  style={{
                    padding: "12px",
                    background: "#f0fdf4",
                    borderRadius: "6px",
                    fontSize: "13px",
                    color: "#166534",
                  }}
                >
                  ✓ Workflow is valid
                </div>
              )}
              {validation.summary && (
                <div
                  style={{
                    padding: "12px",
                    background: "#eff6ff",
                    borderRadius: "6px",
                    fontSize: "13px",
                  }}
                >
                  <div style={{ fontWeight: "600", marginBottom: "8px" }}>
                    Summary
                  </div>
                  <div>Total Steps: {validation.summary.totalSteps}</div>
                  <div>Completed: {validation.summary.completed}</div>
                  <div>Warnings: {validation.summary.warnings}</div>
                </div>
              )}
            </div>
          ) : (
            <div style={{ color: "#6b7280", fontSize: "13px" }}>
              Click "Validate" to check workflow
            </div>
          )}
          {importError && (
            <div
              style={{
                marginTop: "12px",
                padding: "8px",
                background: "#fef2f2",
                borderRadius: "6px",
                fontSize: "12px",
                color: "#991b1b",
              }}
            >
              Import Error: {importError}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WorkflowTester;
