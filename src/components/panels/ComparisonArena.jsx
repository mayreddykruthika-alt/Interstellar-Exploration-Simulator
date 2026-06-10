import React from 'react';

const ComparisonArena = ({ bfsStats, dfsStats, aStarStats }) => {
    return (
        <div className="glass-card" style={{ padding: '1.2rem' }}>
            <h3><i className="fas fa-trophy"></i> 🏆 Algorithm Battle Arena</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginTop: '1rem' }}>
                <div style={{ textAlign: 'center', padding: '0.8rem', background: 'rgba(0,0,0,0.3)', borderRadius: '0.5rem' }}>
                    <div style={{ fontSize: '1.2rem' }}>🌊</div>
                    <div><strong>BFS</strong></div>
                    <div>Nodes: {bfsStats?.nodes || 0}</div>
                    <div>Cost: {bfsStats?.cost || 0}⚡</div>
                </div>
                <div style={{ textAlign: 'center', padding: '0.8rem', background: 'rgba(0,0,0,0.3)', borderRadius: '0.5rem' }}>
                    <div style={{ fontSize: '1.2rem' }}>🌀</div>
                    <div><strong>DFS</strong></div>
                    <div>Nodes: {dfsStats?.nodes || 0}</div>
                    <div>Cost: {dfsStats?.cost || 0}⚡</div>
                </div>
                <div style={{ textAlign: 'center', padding: '0.8rem', background: 'rgba(0,0,0,0.3)', borderRadius: '0.5rem' }}>
                    <div style={{ fontSize: '1.2rem' }}>✨</div>
                    <div><strong>A*</strong></div>
                    <div>Nodes: {aStarStats?.nodes || 0}</div>
                    <div>Cost: {aStarStats?.cost || 0}⚡</div>
                </div>
            </div>
        </div>
    );
};

export default ComparisonArena;