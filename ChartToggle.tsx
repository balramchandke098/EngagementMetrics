
import React from 'react';
import { ChartType } from '../types';

interface ChartToggleProps {
    selectedType: ChartType;
    setSelectedType: (type: ChartType) => void;
}

const ChartToggle: React.FC<ChartToggleProps> = ({ selectedType, setSelectedType }) => {
    return (
        <div className="bg-card-secondary p-1.5 rounded-xl flex w-fit mx-auto">
            <button
                onClick={() => setSelectedType(ChartType.Bar)}
                className={`px-6 py-2 rounded-lg font-semibold transition-colors duration-200 ${selectedType === ChartType.Bar ? 'bg-primary text-white' : 'text-gray-400 hover:text-white'}`}
            >
                Bar Chart
            </button>
            <button
                onClick={() => setSelectedType(ChartType.Line)}
                className={`px-6 py-2 rounded-lg font-semibold transition-colors duration-200 ${selectedType === ChartType.Line ? 'bg-primary text-white' : 'text-gray-400 hover:text-white'}`}
            >
                Line Chart
            </button>
        </div>
    );
};

export default ChartToggle;
