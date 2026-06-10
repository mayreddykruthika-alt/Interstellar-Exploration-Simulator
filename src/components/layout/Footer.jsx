import React from 'react';

const Footer = () => {
    return (
        <footer style={{
            marginTop: '1.5rem',
            padding: '1rem',
            textAlign: 'center',
            fontSize: '0.7rem',
            opacity: 0.6,
            borderTop: '1px solid rgba(255,255,255,0.1)'
        }}>
            <p>🚀 Interstellar Exploration Simulator | Educational Platform for Data Structure Visualization</p>
            <p>BFS: O(V+E) Queue | DFS: O(V+E) Stack | A*: O(b^d) Priority Heap</p>
        </footer>
    );
};

export default Footer;