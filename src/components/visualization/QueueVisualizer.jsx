import React from 'react';

const QueueVisualizer = ({ queue, isStack = false }) => {
    const displayQueue = queue || [];
    
    return (
        <div>
            <div style={{ background: '#0a0f1a', borderRadius: '1rem', padding: '1.5rem', border: '1px solid rgba(0, 255, 255, 0.2)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <span className="badge">{isStack ? "🔝 TOP" : "▶️ FRONT"}</span>
                    <span className="badge">{isStack ? "🔽 BOTTOM" : "◀️ REAR"}</span>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap', minHeight: '80px', alignItems: 'center' }}>
                    {displayQueue.length === 0 ? (
                        <div style={{ textAlign: 'center', color: '#666' }}>📭 Empty</div>
                    ) : (
                        displayQueue.map((item, idx) => (
                            <div key={idx} style={{
                                background: idx === 0 && !isStack ? 'linear-gradient(135deg, #0066ff, #00ccff)' : 
                                           idx === displayQueue.length - 1 && isStack ? 'linear-gradient(135deg, #ff6600, #ffaa00)' :
                                           'linear-gradient(135deg, #1e3a5f, #0f2a4a)',
                                padding: '0.75rem 1.25rem',
                                borderRadius: '0.75rem',
                                fontWeight: 'bold',
                                minWidth: '80px',
                                textAlign: 'center',
                                border: (idx === 0 && !isStack) || (idx === displayQueue.length - 1 && isStack) ? '2px solid cyan' : 'none'
                            }}>
                                {item}
                            </div>
                        ))
                    )}
                </div>
            </div>
            <div style={{ marginTop: '0.5rem', fontSize: '0.7rem', textAlign: 'center', opacity: 0.6 }}>
                {isStack ? "Stack: Last-In-First-Out" : "Queue: First-In-First-Out"} | Size: {displayQueue.length}
            </div>
        </div>
    );
};

export default QueueVisualizer;