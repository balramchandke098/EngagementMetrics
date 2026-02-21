
import React from 'react';

interface HeaderProps {
    onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
    return (
        <header className="md:hidden bg-card p-4 flex items-center justify-between shadow-md">
            <h1 className="text-xl font-bold text-white bg-clip-text text-transparent bg-gradient-to-r from-gradient-from to-gradient-to">EngagementMetrics</h1>
            <button onClick={onMenuClick} className="text-gray-300 hover:text-white" aria-label="Open navigation menu">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    {/* Fix: Changed strokeLineCap to strokeLinecap */}
                    <path strokeLinecap="round" strokeLineJoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                </svg>
            </button>
        </header>
    );
};

export default Header;