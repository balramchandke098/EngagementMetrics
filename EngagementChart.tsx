
import React from 'react';
import { EngagementData } from '../types';

interface BarChartProps {
  data: EngagementData[];
}

const BarChart: React.FC<BarChartProps> = ({ data }) => {
    if (!data || data.length === 0) {
        return <p className="text-gray-400">No data available.</p>;
    }

    const maxValue = Math.max(1, ...data.map(d => d.likes)); // Base scaling on likes
    const chartHeight = 300;
    const chartPadding = 40;
    const barGroupWidth = 30;
    const barWidth = 4;
    const chartWidth = data.length * (barGroupWidth + chartPadding);

    const colors = {
        likes: '#818CF8', 
        comments: '#F472B6',
        shares: '#60A5FA', 
    };

    const yAxisLabels = Array.from({ length: 5 }, (_, i) => {
        const value = Math.floor(maxValue * (i / 4));
        return { value, y: chartHeight - (chartHeight * (i/4)) };
    }).reverse();


    return (
        <div className="w-full overflow-x-auto p-4 bg-background rounded-lg">
            <div className="flex justify-center flex-wrap gap-x-6 gap-y-2 mb-4">
                {Object.entries(colors).map(([key, color]) => (
                    <div key={key} className="flex items-center">
                        <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: color }}></div>
                        <span className="capitalize text-gray-300 text-sm font-medium">{key}</span>
                    </div>
                ))}
            </div>
            <div className="flex justify-center">
                <svg width={chartWidth + 60} height={chartHeight + 40} className="font-sans" aria-label="Bar Chart of post engagement">
                    {/* Y-axis labels */}
                    <g className="text-xs text-gray-400 fill-current">
                        {yAxisLabels.map(label => (
                            <text key={label.value} x="50" y={label.y + 5} textAnchor="end">{label.value.toLocaleString()}</text>
                        ))}
                    </g>
                    <g transform="translate(60, 0)">
                        {data.map((d, i) => (
                            <g key={i} transform={`translate(${i * (barGroupWidth + chartPadding)}, 0)`} role="group" aria-label={`Post ${d.postNumber} engagement`}>
                                {/* Likes */}
                                <rect x={0} y={chartHeight - (d.likes / maxValue) * chartHeight} width={barWidth * 2} height={(d.likes / maxValue) * chartHeight} fill={colors.likes} rx="2"><title>Likes: {d.likes}</title></rect>
                                {/* Comments */}
                                <rect x={barWidth * 2 + 2} y={chartHeight - (d.comments / maxValue) * chartHeight} width={barWidth} height={(d.comments / maxValue) * chartHeight} fill={colors.comments} rx="2"><title>Comments: {d.comments}</title></rect>
                                {/* Shares */}
                                <rect x={barWidth * 3 + 4} y={chartHeight - (d.shares / maxValue) * chartHeight} width={barWidth} height={(d.shares / maxValue) * chartHeight} fill={colors.shares} rx="2"><title>Shares: {d.shares}</title></rect>
                                
                                <text x={barGroupWidth / 2} y={chartHeight + 20} textAnchor="middle" className="fill-current text-gray-400 text-xs">
                                    Post {d.postNumber}
                                </text>
                            </g>
                        ))}
                    </g>
                </svg>
            </div>
        </div>
    );
};

export default BarChart;
