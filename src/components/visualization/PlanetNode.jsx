import React from 'react';

const PlanetNode = ({ name, position, isVisited, isFrontier, isCurrent, inPath, onClick, heuristic, showHeuristic }) => {
    let fillColor = "#1e2a3a";
    if (isCurrent) fillColor = "#f0b27a";
    else if (inPath) fillColor = "#f5cb5c";
    else if (isVisited) fillColor = "#3c7eff";
    else fillColor = "#1f3a4b";
    
    const strokeColor = isFrontier ? "#ffd966" : (isCurrent ? "gold" : "#5dade2");

    return (
        <g onClick={onClick} style={{ cursor: 'pointer' }}>
            <circle
                cx={position.x} cy={position.y}
                r="22"
                fill={fillColor}
                stroke={strokeColor}
                strokeWidth={isCurrent ? 3 : 1.5}
                filter="url(#neonGlow)"
            />
            <text x={position.x} y={position.y + 4} textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">
                {name}
            </text>
            {showHeuristic && heuristic !== undefined && (
                <text x={position.x} y={position.y - 12} fill="#bbddff" fontSize="8">
                    h={heuristic}
                </text>
            )}
        </g>
    );
};

export default PlanetNode;