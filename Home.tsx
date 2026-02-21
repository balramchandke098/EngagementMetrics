
import React from 'react';
import { Page } from '../types';
import Footer from './Footer';

interface HomeProps {
    setCurrentPage: (page: Page) => void;
}

const FeatureIcon = ({ children }: { children: React.ReactNode }) => (
    <div className="mb-4 inline-block bg-card-secondary p-3 rounded-lg">
        {children}
    </div>
);

const Home: React.FC<HomeProps> = ({ setCurrentPage }) => {
    return (
        <div className="space-y-16 sm:space-y-24">
            {/* Hero Section */}
            <section className="text-center rounded-2xl bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-700 p-8 sm:p-12 md:p-16 shadow-2xl">
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight">
                    Instagram Engagement Analytics
                </h1>
                <p className="mt-4 text-lg sm:text-xl text-indigo-200 max-w-2xl mx-auto">
                    Create professional engagement charts and analyze your Instagram performance with AI-powered insights.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                    <button
                        onClick={() => setCurrentPage(Page.Dashboard)}
                        className="bg-white text-primary font-bold py-3 px-8 rounded-lg shadow-md hover:bg-gray-100 transition duration-300 transform hover:scale-105"
                    >
                        Get Started
                    </button>
                    <button className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-lg hover:bg-white hover:text-primary transition duration-300">
                        Sign Up Free
                    </button>
                </div>
            </section>

            {/* Features Section */}
            <section className="grid md:grid-cols-3 gap-8">
                <div className="bg-card p-8 rounded-xl shadow-lg transform hover:-translate-y-2 transition-transform duration-300">
                    <FeatureIcon>
                        {/* Fix: Changed strokeLineCap to strokeLinecap */}
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gradient-from" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLineJoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                    </FeatureIcon>
                    <h3 className="text-2xl font-bold text-white mb-2">Real-time Analytics</h3>
                    <p className="text-gray-400">Track your Instagram engagement metrics in real-time with beautiful charts and insights.</p>
                </div>
                <div className="bg-card p-8 rounded-xl shadow-lg transform hover:-translate-y-2 transition-transform duration-300">
                    <FeatureIcon>
                         {/* Fix: Changed strokeLineCap to strokeLinecap */}
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gradient-from" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLineJoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </FeatureIcon>
                    <h3 className="text-2xl font-bold text-white mb-2">Smart Insights</h3>
                    <p className="text-gray-400">Get actionable insights to improve your content strategy and boost engagement.</p>
                </div>
                <div className="bg-card p-8 rounded-xl shadow-lg transform hover:-translate-y-2 transition-transform duration-300">
                    <FeatureIcon>
                         {/* Fix: Changed strokeLineCap to strokeLinecap */}
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gradient-from" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLineJoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                    </FeatureIcon>
                    <h3 className="text-2xl font-bold text-white mb-2">Export Reports</h3>
                    <p className="text-gray-400">Download professional reports and share with your team or clients.</p>
                </div>
            </section>
            
            <Footer />
        </div>
    );
};

export default Home;