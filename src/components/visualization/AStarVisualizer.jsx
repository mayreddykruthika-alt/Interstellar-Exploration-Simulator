import React from 'react';

const AStarVisualizer = ({ stepData }) => {
    if (!stepData) return null;
    
    return (
        <div style={{ marginTop: '1rem', padding: '0.5rem', background: 'rgba(0,0,0,0.3)', borderRadius: '0.5rem' }}>
            <h4>✨ A* Status</h4>
            <p>Current Node: {stepData.current || 'None'}</p>
            <p>Open Set Size: {stepData.openSet?.length || 0}</p>
            {stepData.gScore && (
                <div>
                    <p>g-scores: {Object.entries(stepData.gScore).slice(0, 3).map(([k, v]) => `${k}:${v}`).join(', ')}...</p>
                </div>
            )}
        </div>
    );
};

export default AStarVisualizer;