import React from 'react';

const Navbar = ({ algorithm, setAlgorithm }) => {
    return (
        <div style={{
            background: 'rgba(10, 12, 18, 0.9)',
            borderRadius: '1rem',
            padding: '1rem 1.5rem',
            marginBottom: '1.5rem',
            border: '1px solid rgba(0, 255, 255, 0.2)'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                    <h1 style={{ fontSize: '1.3rem', background: 'linear-gradient(135deg, #fff, #00ffff)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', margin: 0 }}>
                        🚀 INTERSTELLAR EXPLORATION SIMULATOR
                    </h1>
                    <p style={{ fontSize: '0.7rem', opacity: 0.7, margin: 0 }}>AI-Powered Route Discovery & Data Structure Visualization</p>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button onClick={() => setAlgorithm('BFS')} style={{ background: algorithm === 'BFS' ? '#0066ff' : '#1e2a3a', padding: '0.5rem 1rem', borderRadius: '0.5rem', cursor: 'pointer' }}>🌊 BFS</button>
                    <button onClick={() => setAlgorithm('DFS')} style={{ background: algorithm === 'DFS' ? '#9b59b6' : '#1e2a3a', padding: '0.5rem 1rem', borderRadius: '0.5rem', cursor: 'pointer' }}>🌀 DFS</button>
                    <button onClick={() => setAlgorithm('A*')} style={{ background: algorithm === 'A*' ? '#f5cb5c' : '#1e2a3a', padding: '0.5rem 1rem', borderRadius: '0.5rem', cursor: 'pointer' }}>✨ A*</button>
                </div>
            </div>
        </div>
    );
};

export default Navbar;