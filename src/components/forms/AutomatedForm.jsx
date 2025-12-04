import { useState, useEffect } from 'react';
import useWorkflowStore from '../../store/useWorkflowStore';
import { fetchAutomations } from '../../api/simulate';
import { getAutomationById } from '../../api/automations';

const AutomatedForm = ({ nodeId, nodeData }) => {
  const updateNode = useWorkflowStore((state) => state.updateNode);
  const [title, setTitle] = useState(nodeData?.title || '');
  const [action, setAction] = useState(nodeData?.action || '');
  const [params, setParams] = useState(nodeData?.params || {});
  const [automations, setAutomations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAutomations = async () => {
      try {
        const data = await fetchAutomations();
        setAutomations(data);
      } catch (error) {
        console.error('Failed to load automations:', error);
      } finally {
        setLoading(false);
      }
    };
    loadAutomations();
  }, []);

  useEffect(() => {
    updateNode(nodeId, { title, action, params });
  }, [title, action, params, nodeId, updateNode]);

  useEffect(() => {
    if (action) {
      const automation = getAutomationById(action);
      if (automation) {
        const newParams = {};
        automation.params.forEach((param) => {
          newParams[param] = params[param] || '';
        });
        setParams(newParams);
      }
    }
  }, [action]);

  const handleParamChange = (paramKey, value) => {
    setParams({ ...params, [paramKey]: value });
  };

  const selectedAutomation = action ? getAutomationById(action) : null;

  return (
    <div style={{ padding: '16px' }}>
      <h3 style={{ marginBottom: '16px', fontSize: '16px', fontWeight: '600' }}>Automated Node</h3>

      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
          Title
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter automation title"
          style={{
            width: '100%',
            padding: '8px 12px',
            border: '1px solid #d1d5db',
            borderRadius: '6px',
            fontSize: '14px',
          }}
        />
      </div>

      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
          Action <span style={{ color: '#ef4444' }}>*</span>
        </label>
        {loading ? (
          <div style={{ padding: '8px', color: '#6b7280', fontSize: '14px' }}>Loading...</div>
        ) : (
          <select
            value={action}
            onChange={(e) => setAction(e.target.value)}
            required
            style={{
              width: '100%',
              padding: '8px 12px',
              border: '1px solid #d1d5db',
              borderRadius: '6px',
              fontSize: '14px',
            }}
          >
            <option value="">Select an action</option>
            {automations.map((automation) => (
              <option key={automation.id} value={automation.id}>
                {automation.label} - {automation.description}
              </option>
            ))}
          </select>
        )}
      </div>

      {selectedAutomation && (
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
            Parameters
          </label>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {selectedAutomation.params.map((param) => (
              <div key={param}>
                <label style={{ display: 'block', marginBottom: '4px', fontSize: '13px', color: '#6b7280' }}>
                  {param}
                </label>
                <input
                  type="text"
                  value={params[param] || ''}
                  onChange={(e) => handleParamChange(param, e.target.value)}
                  placeholder={`Enter ${param}`}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    fontSize: '14px',
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AutomatedForm;
