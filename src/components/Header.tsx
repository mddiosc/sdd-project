import { type FC } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useThemeStore } from '../store/themeStore';

const Header: FC = () => {
  const { isDarkMode, toggleTheme } = useThemeStore();
  const location = useLocation();

  return (
    <header className="bg-bg-main border-b border-gray-200 dark:border-gray-800 sticky top-0 z-10 shadow-sm transition-colors duration-200">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-8">
          <Link to="/" className="text-2xl font-bold tracking-tight text-primary">
            SDD Project
          </Link>
          <nav className="hidden md:flex items-center gap-4">
            <Link 
              to="/radar" 
              className={`text-sm font-medium transition-colors hover:text-primary ${
                location.pathname === '/radar' ? 'text-primary' : 'text-gray-500 dark:text-gray-400'
              }`}
            >
              Live Radar
            </Link>
            <Link 
              to="/map" 
              className={`text-sm font-medium transition-colors hover:text-primary ${
                location.pathname === '/map' ? 'text-primary' : 'text-gray-500 dark:text-gray-400'
              }`}
            >
              Interactive Map
            </Link>
          </nav>
        </div>
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary"
          aria-label="Toggle theme"
        >
          {isDarkMode ? (
            <span className="text-xl">🌙</span>
          ) : (
            <span className="text-xl">☀️</span>
          )}
        </button>
      </div>
    </header>
  );
};

export default Header;
