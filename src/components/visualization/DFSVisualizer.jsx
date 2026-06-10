import React from 'react';

const DFSVisualizer = ({ stepData }) => {
    if (!stepData) return null;
    
    return (
        <div style={{ marginTop: '1rem', padding: '0.5rem', background: 'rgba(0,0,0,0.3)', borderRadius: '0.5rem' }}>
            <h4>🌀 DFS Status</h4>
            <p>Current Node: {stepData.current || 'None'}</p>
            <p>Stack Size: {stepData.stack?.length || 0}</p>
            <p>Visited: {(stepData.visited || []).join(' → ') || 'None'}</p>
        </div>
    );
};

export default DFSVisualizer;