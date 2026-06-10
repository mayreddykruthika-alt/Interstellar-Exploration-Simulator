import React from 'react';

const HeapVisualizer = ({ heap }) => {
    const sortedHeap = [...(heap || [])].sort((a, b) => a.f - b.f);
    
    return (
        <div>
            <div style={{ background: '#0a0f1a', borderRadius: '1rem', padding: '1.5rem', border: '1px solid rgba(0, 255, 255, 0.2)' }}>
                <div style={{ marginBottom: '1rem', fontSize: '0.8rem', opacity: 0.8 }}>
                    <i className="fas fa-calculator"></i> f(n) = g(n) + h(n) | Lower f = Higher Priority
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap', minHeight: '100px', alignItems: 'center' }}>
                    {sortedHeap.length === 0 ? (
                        <div style={{ textAlign: 'center', color: '#666' }}>📭 Heap is empty</div>
                    ) : (
                        sortedHeap.map((item, idx) => (
                            <div key={item.node} style={{
                                background: idx === 0 ? 'linear-gradient(135deg, #ff6600, #ffaa00)' : 'linear-gradient(135deg, #1e3a5f, #0f2a4a)',
                                padding: '0.75rem',
                                borderRadius: '0.75rem',
                                textAlign: 'center',
                                minWidth: '90px',
                                border: idx === 0 ? '2px solid #ffaa00' : '1px solid rgba(0,255,255,0.3)'
                            }}>
                                <div style={{ fontWeight: 'bold' }}>{item.node}</div>
                                <div style={{ fontSize: '0.7rem' }}>f = {item.f}</div>
                                {idx === 0 && <div style={{ fontSize: '0.65rem', color: '#ffaa00' }}>▼ HIGHEST PRIORITY</div>}
                            </div>
                        ))
                    )}
                </div>
            </div>
            <div style={{ marginTop: '0.5rem', fontSize: '0.7rem', textAlign: 'center', opacity: 0.6 }}>
                Min-Heap: Parent has lower f-cost than children | Size: {sortedHeap.length}
            </div>
        </div>
    );
};

export default HeapVisualizer;