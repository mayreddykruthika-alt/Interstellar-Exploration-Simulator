import React from 'react';

const Sidebar = ({ onStart, onPause, onNext, onReset, isPlaying, speed, setSpeed, currentStep, totalSteps }) => {
    return (
        <div className="glass-card" style={{ padding: '1.5rem' }}>
            <h3 style={{ marginBottom: '1rem' }}>🎮 Mission Controls</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
                <button 
                    onClick={onStart} 
                    style={{ 
                        padding: '0.75rem', 
                        background: '#00aa44', 
                        cursor: 'pointer',
                        border: 'none',
                        color: 'white',
                        fontWeight: 'bold',
                        borderRadius: '0.5rem',
                        fontSize: '1rem'
                    }}
                >
                    ▶ START
                </button>
                <button 
                    onClick={onPause} 
                    style={{ 
                        padding: '0.75rem', 
                        background: '#ff6600', 
                        cursor: 'pointer',
                        border: 'none',
                        color: 'white',
                        fontWeight: 'bold',
                        borderRadius: '0.5rem',
                        fontSize: '1rem'
                    }}
                >
                    ⏸ PAUSE
                </button>
                <button 
                    onClick={onNext} 
                    style={{ 
                        padding: '0.75rem', 
                        background: '#0066ff', 
                        cursor: 'pointer',
                        border: 'none',
                        color: 'white',
                        fontWeight: 'bold',
                        borderRadius: '0.5rem',
                        fontSize: '1rem'
                    }}
                >
                    ⏩ NEXT STEP
                </button>
                <button 
                    onClick={onReset} 
                    style={{ 
                        padding: '0.75rem', 
                        background: '#cc0000', 
                        cursor: 'pointer',
                        border: 'none',
                        color: 'white',
                        fontWeight: 'bold',
                        borderRadius: '0.5rem',
                        fontSize: '1rem'
                    }}
                >
                    🔄 RESET
                </button>
            </div>
            
            <div style={{ marginTop: '1rem' }}>
                <label>⚡ Speed: {speed}ms</label>
                <input 
                    type="range" 
                    min="200" 
                    max="2000" 
                    step="100" 
                    value={speed} 
                    onChange={(e) => setSpeed(parseInt(e.target.value))} 
                    style={{ width: '100%', marginTop: '0.5rem' }}
                />
            </div>
            
            <div style={{ marginTop: '1rem', padding: '0.5rem', background: 'rgba(0,0,0,0.3)', borderRadius: '0.5rem', textAlign: 'center' }}>
                <div>Step Progress</div>
                <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{currentStep} / {totalSteps}</div>
            </div>
        </div>
    );
};

export default Sidebar;