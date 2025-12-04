import { ReactFlowProvider } from "reactflow";
import Sidebar from "./components/canvas/Sidebar";
import WorkflowCanvas from "./components/canvas/WorkflowCanvas";
import NodeFormPanel from "./components/forms/NodeFormPanel";
import WorkflowTester from "./components/sandbox/WorkflowTester";
import "./App.css";

function App() {
  return (
    <ReactFlowProvider>
      <div style={{ display: "flex", height: "100vh", overflow: "hidden" }}>
        <Sidebar />
        <div style={{ flex: 1, position: "relative" }}>
          <WorkflowCanvas />
        </div>
        <NodeFormPanel />
      </div>
      <WorkflowTester />
    </ReactFlowProvider>
  );
}

export default App;
