import React from 'react';

const EdgeConnection = ({ from, to, fromPos, toPos, cost, isHighlighted }) => {
    return (
        <g>
            <line
                x1={fromPos.x} y1={fromPos.y}
                x2={toPos.x} y2={toPos.y}
                stroke={isHighlighted ? "#ffaa44" : "#3c5a7d"}
                strokeWidth={isHighlighted ? 3 : 1.5}
                strokeDasharray={isHighlighted ? "none" : "4 3"}
            />
            <text x={(fromPos.x + toPos.x) / 2} y={(fromPos.y + toPos.y) / 2 - 5} fill="#88aaff" fontSize="10">
                {cost}⚡
            </text>
        </g>
    );
};

export default EdgeConnection;