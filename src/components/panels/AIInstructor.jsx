import React from 'react';

const AIInstructor = ({ algorithm, currentStep }) => {
    const getExplanation = () => {
        switch(algorithm) {
            case 'BFS':
                return "🌊 BFS explores planets level by level using a QUEUE (FIFO). It guarantees the shortest path in unweighted graphs! The queue ensures we visit planets in the order they're discovered.";
            case 'DFS':
                return "🌀 DFS dives deep using a STACK (LIFO). It explores one path fully before backtracking. The stack helps us remember which planet to explore next.";
            case 'A*':
                return "✨ A* uses a PRIORITY HEAP (Min-Heap). It combines actual cost + heuristic estimate: f(n) = g(n) + h(n). The node with lowest f-cost gets highest priority!";
            default:
                return "Select an algorithm to begin exploration!";
        }
    };

    const getAlgorithmIcon = () => {
        switch(algorithm) {
            case 'BFS': return '🌊';
            case 'DFS': return '🌀';
            case 'A*': return '✨';
            default: return '🤖';
        }
    };

    return (
        <div className="glass-card" style={{ padding: '1.2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
                <div style={{ fontSize: '2rem' }}>{getAlgorithmIcon()}</div>
                <div>
                    <h3 style={{ margin: 0 }}>AI Mission Control</h3>
                    <div className="badge">{algorithm} Algorithm Active</div>
                </div>
            </div>
            
            <div style={{
                background: 'rgba(0, 255, 255, 0.1)',
                borderRadius: '1rem',
                padding: '1rem',
                marginBottom: '1rem',
                borderLeft: '3px solid #00ffff'
            }}>
                <p style={{ lineHeight: 1.5, margin: 0 }}>
                    {getExplanation()}
                </p>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', opacity: 0.7 }}>
                <span>📊 Progress: Step {currentStep || 0}</span>
                <span>🎯 Goal: Neptune</span>
                <span>🚀 Start: Earth</span>
            </div>
        </div>
    );
};

export default AIInstructor;