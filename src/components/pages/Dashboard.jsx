import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import Navbar from '../layout/Navbar';
import Sidebar from '../layout/Sidebar';
import Footer from '../layout/Footer';
import GalaxyMap from '../visualization/GalaxyMap';
import QueueVisualizer from '../visualization/QueueVisualizer';
import HeapVisualizer from '../visualization/HeapVisualizer';
import AIInstructor from '../panels/AIInstructor';
import StatisticsPanel from '../panels/StatisticsPanel';
import ComparisonArena from '../panels/ComparisonArena';
import { 
    buildGraph, startPlanet, goalPlanet, heuristicMap, 
    reconstructPath, calculatePathCost, planetsList 
} from '../data/galaxyData';

const Dashboard = () => {
    const [algorithm, setAlgorithm] = useState("BFS");
    const [steps, setSteps] = useState([]);
    const [currentStepIndex, setCurrentStepIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [speed, setSpeed] = useState(1000);
    const intervalRef = useRef(null);
    const graph = useMemo(() => buildGraph(), []);
    
    const [bfsStats, setBfsStats] = useState(null);
    const [dfsStats, setDfsStats] = useState(null);
    const [aStarStats, setAStarStats] = useState(null);

    // BFS Step Generator
    const generateBFSSteps = useCallback(() => {
        const stepsArray = [];
        const queue = [startPlanet];
        const visited = new Set();
        const parent = {};
        visited.add(startPlanet);
        
        stepsArray.push({ queue: [...queue], visited: Array.from(visited), current: null, parent: { ...parent } });
        
        while (queue.length > 0) {
            const current = queue.shift();
            stepsArray.push({ queue: [...queue], visited: Array.from(visited), current: current, parent: { ...parent } });
            if (current === goalPlanet) break;
            
            for (const neighbor of graph[current]) {
                if (!visited.has(neighbor.node)) {
                    visited.add(neighbor.node);
                    parent[neighbor.node] = current;
                    queue.push(neighbor.node);
                    stepsArray.push({ queue: [...queue], visited: Array.from(visited), current: current, parent: { ...parent }, enqueued: neighbor.node });
                }
            }
        }
        
        const path = reconstructPath(parent, startPlanet, goalPlanet);
        const cost = calculatePathCost(path);
        setBfsStats({ nodes: visited.size, cost, path });
        return stepsArray;
    }, [graph]);

    // DFS Step Generator
    const generateDFSSteps = useCallback(() => {
        const stepsArray = [];
        const stack = [startPlanet];
        const visited = new Set();
        const parent = {};
        
        stepsArray.push({ stack: [...stack], visited: Array.from(visited), current: null, parent: { ...parent } });
        
        while (stack.length > 0) {
            const current = stack.pop();
            if (!visited.has(current)) {
                visited.add(current);
                stepsArray.push({ stack: [...stack], visited: Array.from(visited), current: current, parent: { ...parent } });
                if (current === goalPlanet) break;
                
                for (const neighbor of graph[current]) {
                    if (!visited.has(neighbor.node)) {
                        parent[neighbor.node] = current;
                        stack.push(neighbor.node);
                        stepsArray.push({ stack: [...stack], visited: Array.from(visited), current: current, parent: { ...parent }, pushed: neighbor.node });
                    }
                }
            }
        }
        
        const path = reconstructPath(parent, startPlanet, goalPlanet);
        const cost = calculatePathCost(path);
        setDfsStats({ nodes: visited.size, cost, path });
        return stepsArray;
    }, [graph]);

    // A* Step Generator
    const generateAStarSteps = useCallback(() => {
        const stepsArray = [];
        const openSet = new Set([startPlanet]);
        const cameFrom = {};
        const gScore = {};
        const fScore = {};
        
        planetsList.forEach(p => { gScore[p] = Infinity; fScore[p] = Infinity; });
        gScore[startPlanet] = 0;
        fScore[startPlanet] = heuristicMap[startPlanet];
        let openList = [{ node: startPlanet, f: fScore[startPlanet] }];
        
        stepsArray.push({ openSet: Array.from(openSet), gScore: { ...gScore }, fScore: { ...fScore }, current: null, cameFrom: { ...cameFrom }, heap: [...openList] });
        
        while (openList.length > 0) {
            openList.sort((a, b) => a.f - b.f);
            const currentObj = openList.shift();
            const current = currentObj.node;
            stepsArray.push({ openSet: Array.from(openSet), gScore: { ...gScore }, fScore: { ...fScore }, current: current, cameFrom: { ...cameFrom }, heap: [...openList] });
            if (current === goalPlanet) break;
            openSet.delete(current);
            
            for (const neighbor of graph[current]) {
                const tentativeG = gScore[current] + neighbor.cost;
                if (tentativeG < gScore[neighbor.node]) {
                    cameFrom[neighbor.node] = current;
                    gScore[neighbor.node] = tentativeG;
                    fScore[neighbor.node] = tentativeG + heuristicMap[neighbor.node];
                    if (!openSet.has(neighbor.node)) {
                        openSet.add(neighbor.node);
                        openList.push({ node: neighbor.node, f: fScore[neighbor.node] });
                        stepsArray.push({ openSet: Array.from(openSet), gScore: { ...gScore }, fScore: { ...fScore }, current: current, cameFrom: { ...cameFrom }, heap: [...openList], added: neighbor.node, fValue: fScore[neighbor.node] });
                    }
                }
            }
        }
        
        const path = reconstructPath(cameFrom, startPlanet, goalPlanet);
        const cost = calculatePathCost(path);
        setAStarStats({ nodes: Object.keys(gScore).filter(k => gScore[k] !== Infinity).length, cost, path });
        return stepsArray;
    }, [graph]);

    // Load algorithm steps when algorithm changes
    useEffect(() => {
        let generatedSteps;
        if (algorithm === "BFS") generatedSteps = generateBFSSteps();
        else if (algorithm === "DFS") generatedSteps = generateDFSSteps();
        else generatedSteps = generateAStarSteps();
        
        setSteps(generatedSteps);
        setCurrentStepIndex(0);
        setIsPlaying(false);
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
    }, [algorithm]);

    // Auto-play effect
    useEffect(() => {
        if (isPlaying && currentStepIndex < steps.length - 1) {
            intervalRef.current = setInterval(() => {
                setCurrentStepIndex(prev => {
                    if (prev >= steps.length - 1) {
                        setIsPlaying(false);
                        return prev;
                    }
                    return prev + 1;
                });
            }, speed);
        } else if (!isPlaying && intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [isPlaying, steps.length, speed]);

    // Button handlers - THESE NEED TO BE PROPERLY DEFINED
    const handleStart = () => {
        console.log("Start button clicked");
        setIsPlaying(true);
    };

    const handlePause = () => {
        console.log("Pause button clicked");
        setIsPlaying(false);
    };

    const handleNext = () => {
        console.log("Next button clicked");
        if (currentStepIndex < steps.length - 1) {
            setCurrentStepIndex(prev => prev + 1);
        }
    };

    const handleReset = () => {
        console.log("Reset button clicked");
        setIsPlaying(false);
        setCurrentStepIndex(0);
    };

    const handleAlgorithmChange = (newAlgorithm) => {
        console.log("Algorithm changed to:", newAlgorithm);
        setAlgorithm(newAlgorithm);
    };

    const handleSpeedChange = (newSpeed) => {
        setSpeed(newSpeed);
    };

    const currentStep = steps[currentStepIndex] || {};
    
    const getVisited = () => currentStep.visited || [];
    const getFrontier = () => {
        if (algorithm === "BFS") return currentStep.queue || [];
        if (algorithm === "DFS") return currentStep.stack || [];
        if (algorithm === "A*") return currentStep.openSet || [];
        return [];
    };
    const getHeap = () => currentStep.heap || [];
    const getPath = () => {
        if (algorithm === "A*" && currentStep.cameFrom) {
            return reconstructPath(currentStep.cameFrom, startPlanet, goalPlanet);
        }
        if (currentStep.parent) {
            return reconstructPath(currentStep.parent, startPlanet, goalPlanet);
        }
        return [];
    };
    
    const path = getPath();
    const pathCost = calculatePathCost(path);

    return (
        <div style={{ padding: '1rem', maxWidth: '1400px', margin: '0 auto' }}>
            <Navbar algorithm={algorithm} setAlgorithm={handleAlgorithmChange} />
            
            <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr 320px', gap: '1rem', marginBottom: '1.5rem' }}>
                <Sidebar 
                    onStart={handleStart}
                    onPause={handlePause}
                    onNext={handleNext}
                    onReset={handleReset}
                    isPlaying={isPlaying}
                    speed={speed}
                    setSpeed={handleSpeedChange}
                    currentStep={currentStepIndex}
                    totalSteps={steps.length - 1}
                />
                
                <div className="glass-card" style={{ padding: '1rem' }}>
                    <h3 style={{ marginBottom: '1rem' }}>🗺️ Galaxy Map Explorer</h3>
                    <GalaxyMap 
                        visitedNodes={getVisited()}
                        frontierNodes={getFrontier()}
                        currentNode={currentStep.current}
                        algorithmPath={path}
                        algorithmType={algorithm}
                    />
                </div>
                
                <AIInstructor algorithm={algorithm} currentStep={currentStepIndex} />
            </div>
            
            <div className="glass-card" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
                <h3 style={{ marginBottom: '1rem' }}>
                    {algorithm === "BFS" && "📋 Queue Visualization (FIFO - First In First Out)"}
                    {algorithm === "DFS" && "📚 Stack Visualization (LIFO - Last In First Out)"}
                    {algorithm === "A*" && "🌲 Heap Priority Queue Visualization (Min-Heap)"}
                </h3>
                {algorithm === "BFS" && <QueueVisualizer queue={currentStep.queue || []} />}
                {algorithm === "DFS" && <QueueVisualizer queue={currentStep.stack || []} isStack={true} />}
                {algorithm === "A*" && <HeapVisualizer heap={getHeap()} />}
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                <StatisticsPanel 
                    visitedCount={getVisited().length}
                    pathCost={pathCost}
                    pathLength={path.length - 1}
                    frontierSize={getFrontier().length}
                />
                <ComparisonArena 
                    bfsStats={bfsStats}
                    dfsStats={dfsStats}
                    aStarStats={aStarStats}
                />
            </div>
            
            <Footer />
        </div>
    );
};

export default Dashboard;