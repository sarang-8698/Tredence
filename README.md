# Mini HR Workflow Designer

A fully-featured drag-and-drop workflow builder for HR processes, built with React, React Flow, Zustand, and MSW.

## 🎯 Overview

This application provides a visual workflow designer where users can create, configure, and test HR workflows using a canvas-based interface. The application supports multiple node types, dynamic form generation, workflow validation, and simulation capabilities.

## ✨ Features

### Core Functionality

- **Drag-and-Drop Canvas**: Intuitive workflow builder with React Flow
- **5 Node Types**: Start, Task, Approval, Automated, and End nodes
- **Dynamic Forms**: Right-side panel with node-specific configuration forms
- **Workflow Validation**: Comprehensive validation with error and warning detection
- **Workflow Simulation**: Mock API integration for testing workflows
- **JSON Export/Import**: Save and load workflows as JSON files
- **Undo/Redo**: History management for workflow changes

### Node Types

1. **Start Node** (Green)
   - Start title configuration
   - Metadata key-value pairs

2. **Task Node** (Purple)
   - Title (required)
   - Description
   - Assignee
   - Due date
   - Custom fields

3. **Approval Node** (Blue)
   - Title
   - Approver role
   - Auto-approve threshold

4. **Automated Node** (Yellow)
   - Title
   - Action selection (from API)
   - Dynamic parameter configuration

5. **End Node** (Red)
   - End message
   - Summary flag

### Visual Design

- Card-style nodes with rounded corners and subtle shadows
- Color-coded node types for easy identification
- Dotted canvas background
- Clean, minimalistic UI matching modern design standards
- Responsive layout with collapsible panels

## 🏗️ Architecture

### Folder Structure

```
src/
├── components/
│   ├── canvas/
│   │   ├── WorkflowCanvas.jsx    # Main canvas component
│   │   ├── Sidebar.jsx           # Left sidebar with node types
│   │   └── NodeRenderer.jsx      # Node type mappings
│   ├── forms/
│   │   ├── NodeFormPanel.jsx     # Main form panel container
│   │   ├── StartForm.jsx         # Start node form
│   │   ├── TaskForm.jsx          # Task node form
│   │   ├── ApprovalForm.jsx     # Approval node form
│   │   ├── AutomatedForm.jsx    # Automated node form
│   │   └── EndForm.jsx           # End node form
│   └── sandbox/
│       └── WorkflowTester.jsx    # Workflow testing panel
├── nodes/
│   ├── StartNode.jsx             # Start node component
│   ├── TaskNode.jsx              # Task node component
│   ├── ApprovalNode.jsx         # Approval node component
│   ├── AutomatedNode.jsx        # Automated node component
│   └── EndNode.jsx              # End node component
├── store/
│   ├── useWorkflowStore.js       # Zustand store for workflow state
│   └── useSelectedNodeStore.js   # Zustand store for selection state
├── api/
│   ├── handlers.js               # MSW request handlers
│   ├── mockServer.js             # MSW server setup
│   ├── automations.js            # Automation actions definitions
│   └── simulate.js               # API client functions
└── utils/
    ├── validators.js             # Workflow validation logic
    ├── serializer.js             # JSON export/import utilities
    └── defaultNodes.js           # Default node data generators
```

### State Management

- **Zustand Stores**:
  - `useWorkflowStore`: Manages nodes, edges, and history
  - `useSelectedNodeStore`: Manages selected node state

- **React Flow**:
  - Handles canvas rendering, drag-and-drop, and connections
  - Manages node positions and edge routing

### API Layer

- **MSW (Mock Service Worker)**: Intercepts API calls in development
- **Endpoints**:
  - `GET /api/automations`: Returns available automation actions
  - `POST /api/simulate`: Simulates workflow execution

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd tredence
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 📖 Usage Guide

### Creating a Workflow

1. **Add Nodes**: 
   - Drag nodes from the left sidebar onto the canvas, or
   - Click on a node type in the sidebar to add it at a default position

2. **Configure Nodes**:
   - Click on a node to select it
   - Use the right-side panel to configure node properties
   - Changes are saved automatically

3. **Connect Nodes**:
   - Drag from a node's output handle (bottom) to another node's input handle (top)
   - Connections are automatically saved

4. **Delete Nodes/Edges**:
   - Select a node and click "Delete" in the form panel, or
   - Select a node/edge and press Delete key

### Testing Workflows

1. **Validate Workflow**:
   - Open the Workflow Tester panel (bottom of screen)
   - Click "Validate" to check for errors and warnings

2. **Run Simulation**:
   - Click "Run Simulation" to execute the workflow
   - View execution logs in real-time
   - Check validation results and summary

3. **Export/Import**:
   - Click "Export JSON" to download workflow as JSON
   - Click "Import JSON" to load a saved workflow

## 🧪 Validation Rules

The workflow validator checks for:

- **Required Nodes**: At least one Start and one End node
- **Disconnected Nodes**: Nodes not connected to the workflow
- **Cycles**: Circular dependencies in the workflow
- **Required Fields**: Missing required fields in nodes
- **Node Configuration**: Proper configuration of each node type

## 🎨 Design Decisions

### Why React Flow?

- Industry-standard library for node-based editors
- Excellent performance with large workflows
- Built-in features: zoom, pan, minimap, controls
- Extensible and customizable

### Why Zustand?

- Lightweight state management
- Simple API without boilerplate
- Excellent TypeScript support (future-ready)
- Better performance than Context API for frequent updates

### Why MSW?

- Intercept API calls without backend
- Realistic development experience
- Easy to replace with real API later
- Works seamlessly with Vite

## 🔧 Technical Stack

- **React 19**: UI library
- **Vite**: Build tool and dev server
- **React Flow**: Canvas and node rendering
- **Zustand**: State management
- **MSW**: API mocking
- **Dagre**: (Installed, ready for auto-layout feature)

## 📝 What's Implemented

✅ Drag-and-drop workflow builder  
✅ 5 node types with custom styling  
✅ Dynamic form panels for each node type  
✅ Workflow validation  
✅ Workflow simulation with mock API  
✅ JSON export/import  
✅ Undo/redo functionality  
✅ Node deletion  
✅ Connection management  
✅ Visual design matching Canva references  

## 🚧 Future Enhancements

- [ ] Auto-layout using Dagre
- [ ] Node templates/presets
- [ ] Workflow versioning
- [ ] Collaboration features
- [ ] Real-time updates
- [ ] Advanced validation rules
- [ ] Workflow analytics
- [ ] Custom node types
- [ ] Workflow sharing
- [ ] Integration with real HR systems

## 📸 Screenshots

*Screenshots would be added here showing:*
- Main canvas with workflow
- Node configuration panel
- Workflow tester with execution logs
- Validation results

## 🤝 Contributing

This is a Tredence Inc assignment project. For contributions, please follow the existing code style and architecture patterns.

## 📄 License

This project is part of a Tredence Inc assignment.

## 👨‍💻 Author

Built as part of Tredence Inc technical assessment.

---

**Note**: This application uses MSW for API mocking in development. In production, replace the mock server with actual API endpoints.
