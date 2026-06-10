import React from 'react';

const BFSVisualizer = ({ stepData }) => {
    if (!stepData) return null;
    
    return (
        <div style={{ marginTop: '1rem', padding: '0.5rem', background: 'rgba(0,0,0,0.3)', borderRadius: '0.5rem' }}>
            <h4>🌊 BFS Status</h4>
            <p>Current Node: {stepData.current || 'None'}</p>
            <p>Queue Size: {stepData.queue?.length || 0}</p>
            <p>Visited: {(stepData.visited || []).join(' → ') || 'None'}</p>
        </div>
    );
};

export default BFSVisualizer;