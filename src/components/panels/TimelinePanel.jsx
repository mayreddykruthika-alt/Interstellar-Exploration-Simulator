import React from 'react';

const TimelinePanel = ({ currentStep, totalSteps }) => {
    const progress = totalSteps > 0 ? (currentStep / totalSteps) * 100 : 0;

    return (
        <div className="glass-card" style={{ padding: '1rem' }}>
            <h4><i className="fas fa-chart-line"></i> Search Progress Timeline</h4>
            <div style={{ marginTop: '0.5rem' }}>
                <div style={{
                    background: 'rgba(255,255,255,0.1)',
                    borderRadius: '10px',
                    height: '8px',
                    overflow: 'hidden'
                }}>
                    <div style={{
                        width: `${progress}%`,
                        height: '100%',
                        background: 'linear-gradient(90deg, #00aaff, #00ffaa)',
                        transition: 'width 0.3s ease'
                    }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', fontSize: '0.75rem' }}>
                    <span>Step {currentStep}</span>
                    <span>Total {totalSteps} steps</span>
                </div>
            </div>
        </div>
    );
};

export default TimelinePanel;