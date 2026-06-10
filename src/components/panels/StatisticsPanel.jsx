import React from 'react';

const StatisticsPanel = ({ visitedCount, pathCost, pathLength, frontierSize }) => {
    return (
        <div className="glass-card" style={{ padding: '1.2rem' }}>
            <h3><i className="fas fa-chart-line"></i> 📊 Mission Telemetry</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8rem', marginTop: '1rem' }}>
                <div style={{ textAlign: 'center', padding: '0.5rem', background: 'rgba(0,0,0,0.3)', borderRadius: '0.5rem' }}>
                    <div style={{ fontSize: '0.7rem' }}>🌍 Visited</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#00ffff' }}>{visitedCount}/7</div>
                </div>
                <div style={{ textAlign: 'center', padding: '0.5rem', background: 'rgba(0,0,0,0.3)', borderRadius: '0.5rem' }}>
                    <div style={{ fontSize: '0.7rem' }}>⚡ Fuel Cost</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#ffaa00' }}>{pathCost}</div>
                </div>
                <div style={{ textAlign: 'center', padding: '0.5rem', background: 'rgba(0,0,0,0.3)', borderRadius: '0.5rem' }}>
                    <div style={{ fontSize: '0.7rem' }}>🛤️ Path Length</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#88ff88' }}>{pathLength} hops</div>
                </div>
                <div style={{ textAlign: 'center', padding: '0.5rem', background: 'rgba(0,0,0,0.3)', borderRadius: '0.5rem' }}>
                    <div style={{ fontSize: '0.7rem' }}>🎯 Frontier</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#ff66cc' }}>{frontierSize}</div>
                </div>
            </div>
        </div>
    );
};

export default StatisticsPanel;