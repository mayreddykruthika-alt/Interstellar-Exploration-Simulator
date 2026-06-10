export const planetsList = ["Earth", "Mars", "Titan", "Jupiter", "Neptune", "Venus", "Saturn"];

export const edgesData = [
    { from: "Earth", to: "Mars", cost: 2 },
    { from: "Earth", to: "Titan", cost: 3 },
    { from: "Earth", to: "Venus", cost: 1 },
    { from: "Mars", to: "Jupiter", cost: 4 },
    { from: "Titan", to: "Jupiter", cost: 1 },
    { from: "Titan", to: "Saturn", cost: 5 },
    { from: "Jupiter", to: "Neptune", cost: 2 },
    { from: "Saturn", to: "Neptune", cost: 3 },
];

export const heuristicMap = {
    Earth: 9, Mars: 7, Titan: 5, Jupiter: 2, Neptune: 0, Venus: 8, Saturn: 3
};

export const startPlanet = "Earth";
export const goalPlanet = "Neptune";

export const planetPositions = {
    Earth: { x: 200, y: 350 },
    Venus: { x: 100, y: 420 },
    Mars: { x: 380, y: 200 },
    Titan: { x: 450, y: 370 },
    Jupiter: { x: 650, y: 280 },
    Saturn: { x: 720, y: 430 },
    Neptune: { x: 950, y: 350 }
};

export function buildGraph() {
    const graph = {};
    planetsList.forEach(p => graph[p] = []);
    edgesData.forEach(edge => {
        graph[edge.from].push({ node: edge.to, cost: edge.cost });
        graph[edge.to].push({ node: edge.from, cost: edge.cost });
    });
    return graph;
}

export function reconstructPath(parentMap, start, goal) {
    const path = [];
    let curr = goal;
    while (curr && curr !== start) {
        path.unshift(curr);
        curr = parentMap[curr];
    }
    if (curr === start) path.unshift(start);
    return path;
}

export function calculatePathCost(path) {
    let cost = 0;
    for (let i = 0; i < path.length - 1; i++) {
        const edge = edgesData.find(e => 
            (e.from === path[i] && e.to === path[i + 1]) || 
            (e.from === path[i + 1] && e.to === path[i])
        );
        if (edge) cost += edge.cost;
    }
    return cost;
}