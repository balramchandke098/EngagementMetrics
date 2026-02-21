
import React, { useState, useCallback } from 'react';
import { AnalysisResult, ChartType } from '../types';
import { generateEngagementData } from '../services/geminiService';
import BarChart from './BarChart';
import LineChart from './LineChart';
import SummaryCard from './SummaryCard';
import ChartToggle from './ChartToggle';

const Dashboard: React.FC = () => {
  const [handle, setHandle] = useState<string>('');
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [chartType, setChartType] = useState<ChartType>(ChartType.Bar);

  const handleGenerateChart = useCallback(async () => {
    if (!handle.trim()) {
      setError('Please enter an Instagram handle.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const data = await generateEngagementData(handle);
      setAnalysisResult(data);
    } catch (err) {
      console.error(err);
      setError('Failed to generate engagement data. Please check the handle or try again later.');
    } finally {
      setIsLoading(false);
    }
  }, [handle]);

  const handleKeyPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') handleGenerateChart();
  };
  
  const summary = analysisResult?.summaryData;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-white">Dashboard</h1>
        <p className="text-lg text-gray-400 mt-1">Analyze Instagram engagement metrics</p>
      </div>

      <div className="bg-card p-6 rounded-2xl shadow-lg">
        <label htmlFor="handle-input" className="block text-lg font-semibold text-white mb-3">Enter Instagram Handle:</label>
        <div className="flex flex-col sm:flex-row gap-4">
          <input
            id="handle-input"
            type="text"
            value={handle}
            onChange={(e) => setHandle(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="@username"
            className="w-full bg-card-secondary text-white border-2 border-gray-600 rounded-lg py-3 px-4 focus:ring-2 focus:ring-primary focus:border-primary transition"
            disabled={isLoading}
            aria-label="Instagram handle"
          />
          <button
            onClick={handleGenerateChart}
            disabled={isLoading}
            className="bg-gradient-to-r from-primary to-purple-500 text-white font-bold py-3 px-8 rounded-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center shadow-lg"
            aria-live="polite"
          >
            {isLoading ? 'Generating...' : 'Generate Chart'}
          </button>
        </div>
      </div>

       {summary && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <SummaryCard title="Avg Engagement" value={summary.avgEngagement} color="purple" />
            <SummaryCard title="Total Likes" value={summary.totalLikes.toLocaleString()} color="pink" />
            <SummaryCard title="Total Comments" value={summary.totalComments.toLocaleString()} color="blue" />
            <SummaryCard title="Avg Views/Post" value={summary.avgViewsPost.toLocaleString()} color="purple" />
            <SummaryCard title="Conversion Rate" value={summary.conversionRate} color="pink" />
            <SummaryCard title="Total Reach" value={summary.totalReach.toLocaleString()} color="blue" />
        </div>
      )}

      <div className={`bg-card p-6 rounded-2xl shadow-lg min-h-[450px] flex flex-col items-center justify-center transition-all duration-300 ${!analysisResult && !isLoading && !error ? 'py-20' : ''}`}>
        {isLoading && <div className="text-center text-gray-400" role="status">Generating analysis for @{handle}...</div>}
        {error && <p className="text-red-400 text-center font-semibold" role="alert">{error}</p>}
        {!isLoading && !error && analysisResult && (
          <div className="w-full space-y-6">
              <ChartToggle selectedType={chartType} setSelectedType={setChartType} />
              {chartType === ChartType.Bar ? (
                <BarChart data={analysisResult.chartData} />
              ) : (
                <LineChart data={analysisResult.chartData} />
              )}
          </div>
        )}
        {!isLoading && !error && !analysisResult && (
          <div className="text-center text-gray-500">
            <p className="text-2xl font-semibold">Enter an Instagram Handle to Begin</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
