import { http, HttpResponse } from 'msw';
import { AUTOMATION_ACTIONS } from './automations.js';

export const handlers = [
  // GET /automations - Returns available automation actions
  http.get('/api/automations', () => {
    return HttpResponse.json(AUTOMATION_ACTIONS);
  }),

  // POST /simulate - Simulates workflow execution
  http.post('/api/simulate', async ({ request }) => {
    const body = await request.json();
    const { nodes, edges } = body;

    if (!nodes || !edges) {
      return HttpResponse.json(
        { error: 'Invalid request: nodes and edges are required' },
        { status: 400 }
      );
    }

    // Build execution log based on workflow structure
    const executionLog = [];
    const visited = new Set();
    const nodeMap = new Map(nodes.map((node) => [node.id, node]));

    // Find start node
    const startNode = nodes.find((node) => node.type === 'start');
    if (!startNode) {
      return HttpResponse.json(
        { error: 'Workflow must have a start node', executionLog: [] },
        { status: 400 }
      );
    }

    // Build adjacency list
    const graph = new Map();
    nodes.forEach((node) => graph.set(node.id, []));
    edges.forEach((edge) => {
      graph.get(edge.source).push(edge.target);
    });

    // BFS traversal to simulate execution
    const queue = [{ nodeId: startNode.id, step: 0 }];
    visited.add(startNode.id);

    while (queue.length > 0) {
      const { nodeId, step } = queue.shift();
      const node = nodeMap.get(nodeId);

      if (!node) continue;

      // Generate log entry based on node type
      let logMessage = '';
      let status = 'success';

      switch (node.type) {
        case 'start':
          logMessage = `[Step ${step + 1}] Started workflow: ${node.data?.startTitle || 'Process'}`;
          break;
        case 'task':
          logMessage = `[Step ${step + 1}] Executing task: ${node.data?.title || 'Untitled Task'}`;
          if (node.data?.assignee) {
            logMessage += ` (Assigned to: ${node.data.assignee})`;
          }
          break;
        case 'approval':
          logMessage = `[Step ${step + 1}] Waiting for approval: ${node.data?.title || 'Approval Required'}`;
          if (node.data?.approverRole) {
            logMessage += ` (Role: ${node.data.approverRole})`;
          }
          // Simulate approval decision
          const approved = Math.random() > 0.3; // 70% approval rate
          logMessage += ` - ${approved ? 'APPROVED' : 'REJECTED'}`;
          if (!approved) status = 'warning';
          break;
        case 'automated':
          logMessage = `[Step ${step + 1}] Running automation: ${node.data?.action || 'Unknown Action'}`;
          if (node.data?.params && Object.keys(node.data.params).length > 0) {
            logMessage += ` with params: ${JSON.stringify(node.data.params)}`;
          }
          break;
        case 'end':
          logMessage = `[Step ${step + 1}] Workflow completed: ${node.data?.endMessage || 'Process Complete'}`;
          if (node.data?.summaryFlag) {
            logMessage += ' (Summary generated)';
          }
          break;
        default:
          logMessage = `[Step ${step + 1}] Processing node: ${nodeId}`;
      }

      executionLog.push({
        step: step + 1,
        nodeId,
        nodeType: node.type,
        message: logMessage,
        status,
        timestamp: new Date().toISOString(),
      });

      // Add connected nodes to queue
      const neighbors = graph.get(nodeId) || [];
      neighbors.forEach((neighborId) => {
        if (!visited.has(neighborId)) {
          visited.add(neighborId);
          queue.push({ nodeId: neighborId, step: step + 1 });
        }
      });
    }

    return HttpResponse.json({
      success: true,
      executionLog,
      summary: {
        totalSteps: executionLog.length,
        completed: executionLog.filter((log) => log.status === 'success').length,
        warnings: executionLog.filter((log) => log.status === 'warning').length,
      },
    });
  }),
];
