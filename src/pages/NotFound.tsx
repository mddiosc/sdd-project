import React from 'react';
import { Link } from 'react-router-dom';

const NotFound: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4 bg-bg-main">
      <h1 className="text-9xl font-extrabold text-primary mb-4 animate-bounce">404</h1>
      <h2 className="text-4xl font-bold mb-4 tracking-tight">Oops! Page Not Found</h2>
      <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-lg text-lg">
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      <Link
        to="/"
        className="inline-flex items-center px-8 py-3 bg-primary text-white font-semibold rounded-full hover:bg-blue-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
      >
        Go back to Home
      </Link>
    </div>
  );
};

export default NotFound;
