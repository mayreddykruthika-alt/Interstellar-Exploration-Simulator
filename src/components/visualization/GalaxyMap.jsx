import React from 'react';
import { planetPositions, planetsList, edgesData, heuristicMap } from '../data/galaxyData';

const GalaxyMap = ({ visitedNodes, frontierNodes, currentNode, algorithmPath, algorithmType }) => {
    const uniqueEdges = [];
    const edgeKey = new Set();
    edgesData.forEach(e => {
        let key = e.from < e.to ? e.from + e.to : e.to + e.from;
        if (!edgeKey.has(key)) {
            edgeKey.add(key);
            uniqueEdges.push(e);
        }
    });

    return (
        <svg width="100%" height="500" viewBox="0 0 1100 600" style={{
            background: 'radial-gradient(circle at 30% 40%, #0a0e27, #050810)',
            borderRadius: '1rem',
            overflow: 'visible'
        }}>
            {[...Array(50)].map((_, i) => (
                <circle key={i} cx={Math.random() * 1100} cy={Math.random() * 600} r={Math.random() * 2} fill="white" opacity={Math.random() * 0.5} />
            ))}
            {uniqueEdges.map((edge, idx) => {
                const p1 = planetPositions[edge.from], p2 = planetPositions[edge.to];
                if (!p1 || !p2) return null;
                const isInPath = algorithmPath?.includes(edge.from) && algorithmPath?.includes(edge.to) &&
                    Math.abs(algorithmPath.indexOf(edge.from) - algorithmPath.indexOf(edge.to)) === 1;
                return (
                    <g key={idx}>
                        <line x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke={isInPath ? "#f5cb5c" : "#3c5a7d"} strokeWidth={isInPath ? 4 : 2} strokeDasharray={isInPath ? "none" : "6 4"}/>
                        <rect x={(p1.x + p2.x)/2 - 22} y={(p1.y + p2.y)/2 - 12} width="44" height="22" rx="11" fill="#0a0e27" stroke={isInPath ? "#f5cb5c" : "#00aaff"} strokeWidth="1.5"/>
                        <text x={(p1.x + p2.x)/2} y={(p1.y + p2.y)/2 + 4} textAnchor="middle" fill="#00ffff" fontSize="12" fontWeight="bold">{edge.cost}⚡</text>
                    </g>
                );
            })}
            {planetsList.map(planet => {
                const pos = planetPositions[planet];
                const isVisited = visitedNodes?.includes(planet);
                const isFrontier = frontierNodes?.includes(planet);
                const isCurrent = currentNode === planet;
                const inPath = algorithmPath?.includes(planet);
                let fillColor = "#1e2a3a";
                if (isCurrent) fillColor = "#f0b27a";
                else if (inPath) fillColor = "#f5cb5c";
                else if (isVisited) fillColor = "#3c7eff";
                const strokeColor = isFrontier ? "#ffd966" : (isCurrent ? "gold" : "#5dade2");
                return (
                    <g key={planet}>
                        <circle cx={pos.x} cy={pos.y} r="30" fill={fillColor} stroke={strokeColor} strokeWidth={isCurrent ? 4 : 2} opacity="0.95"/>
                        <text x={pos.x} y={pos.y + 5} textAnchor="middle" fill="white" fontSize="13" fontWeight="bold">{planet}</text>
                        {isFrontier && <text x={pos.x} y={pos.y - 20} textAnchor="middle" fill="#ffd966" fontSize="10">⚡ FRONTIER</text>}
                        {isCurrent && <text x={pos.x} y={pos.y - 20} textAnchor="middle" fill="#ffaa00" fontSize="10">🎯 CURRENT</text>}
                        {algorithmType === "A*" && heuristicMap[planet] !== undefined && !isCurrent && (
                            <text x={pos.x} y={pos.y - 35} textAnchor="middle" fill="#88ddff" fontSize="10">h={heuristicMap[planet]}</text>
                        )}
                    </g>
                );
            })}
        </svg>
    );
};

export default GalaxyMap;