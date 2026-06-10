import React, { createContext, useState, useContext } from 'react';

const AlgorithmContext = createContext();

export const useAlgorithm = () => useContext(AlgorithmContext);

export const AlgorithmProvider = ({ children }) => {
    const [algorithm, setAlgorithm] = useState("BFS");
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentStep, setCurrentStep] = useState(0);
    const [steps, setSteps] = useState([]);
    const [stepData, setStepData] = useState(null);
    const [speed, setSpeed] = useState(1000);

    return (
        <AlgorithmContext.Provider value={{
            algorithm, setAlgorithm,
            isPlaying, setIsPlaying,
            currentStep, setCurrentStep,
            steps, setSteps,
            stepData, setStepData,
            speed, setSpeed
        }}>
            {children}
        </AlgorithmContext.Provider>
    );
};