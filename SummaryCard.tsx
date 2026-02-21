
import React from 'react';

interface SummaryCardProps {
    title: string;
    value: string | number;
    color: 'purple' | 'pink' | 'blue';
}

const colorClasses = {
    purple: 'from-purple-500 to-indigo-500',
    pink: 'from-pink-500 to-rose-500',
    blue: 'from-sky-500 to-cyan-500',
};

const SummaryCard: React.FC<SummaryCardProps> = ({ title, value, color }) => {
    return (
        <div className={`p-6 rounded-2xl bg-gradient-to-br ${colorClasses[color]} text-white shadow-lg`}>
            <p className="text-sm font-medium uppercase tracking-wider opacity-80">{title}</p>
            <p className="text-4xl font-bold mt-1">{value}</p>
        </div>
    );
};

export default SummaryCard;
