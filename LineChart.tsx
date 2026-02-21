
import React from 'react';
import { EngagementData } from '../types';

interface LineChartProps {
  data: EngagementData[];
}

const LineChart: React.FC<LineChartProps> = ({ data }) => {
    if (!data || data.length === 0) {
        return <p className="text-gray-400">No data available.</p>;
    }

    const maxValue = Math.max(1, ...data.flatMap(d => [d.likes, d.comments, d.shares, d.saves]));
    const chartHeight = 300;
    const chartWidth = 600; // Fixed width for line chart
    const yPadding = 20;
    const xPadding = 60;

    const colors = {
        likes: '#818CF8', 
        comments: '#F472B6',
        shares: '#60A5FA', 
        saves: '#34D399',
    };

    const generatePath = (metric: keyof Omit<EngagementData, 'postNumber'>) => {
        if(data.length < 2) return "";
        let path = `M ${xPadding},${chartHeight - yPadding - (data[0][metric] / maxValue) * (chartHeight - yPadding * 2)}`;
        data.forEach((d, i) => {
            if (i === 0) return;
            const x = xPadding + i * (chartWidth - xPadding * 2) / (data.length - 1);
            const y = chartHeight - yPadding - (d[metric] / maxValue) * (chartHeight - yPadding * 2);
            path += ` L ${x},${y}`;
        });
        return path;
    };
    
    const yAxisLabels = Array.from({ length: 5 }, (_, i) => {
        const value = Math.floor(maxValue * (i / 4));
        return { value, y: chartHeight - yPadding - ((chartHeight - yPadding*2) * (i/4)) };
    });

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
            <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-auto font-sans" aria-label="Line chart of post engagement">
                {/* Y-axis and grid lines */}
                 <g className="text-xs text-gray-600 fill-current">
                    {yAxisLabels.map(label => (
                        <g key={label.value}>
                           <text x={xPadding - 10} y={label.y + 4} textAnchor="end">{label.value.toLocaleString()}</text>
                           <line x1={xPadding} y1={label.y} x2={chartWidth-xPadding} y2={label.y} stroke="currentColor" strokeWidth="0.5" />
                        </g>
                    ))}
                </g>

                {/* X-axis labels */}
                <g className="text-xs text-gray-400 fill-current">
                    {data.map((d, i) => (
                         <text key={i} x={xPadding + i * (chartWidth - xPadding * 2) / (data.length - 1)} y={chartHeight - 5} textAnchor="middle">
                           P{d.postNumber}
                         </text>
                    ))}
                </g>

                {/* Data Lines */}
                {Object.keys(colors).map(metric => (
                    // Fix: Changed strokeLineCap to strokeLinecap
                    <path key={metric} d={generatePath(metric as any)} fill="none" stroke={colors[metric as keyof typeof colors]} strokeWidth="3" strokeLinecap="round" strokeLineJoin="round" />
                ))}
            </svg>
        </div>
    );
};

export default LineChart;