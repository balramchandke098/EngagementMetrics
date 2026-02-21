
export enum Page {
  Home = 'Home',
  Dashboard = 'Dashboard',
  Plans = 'Plans',
  Profile = 'Profile',
}

export interface EngagementData {
  postNumber: number;
  likes: number;
  comments: number;
  shares: number;
  saves: number;
}

export interface SummaryData {
    avgEngagement: string;
    totalLikes: number;
    totalComments: number;
    avgViewsPost: number;
    conversionRate: string;
    totalReach: number;
}

export interface AnalysisResult {
    summaryData: SummaryData;
    chartData: EngagementData[];
}

export enum ChartType {
    Bar = 'bar',
    Line = 'line',
}
