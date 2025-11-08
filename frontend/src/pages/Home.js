import React from 'react';
import { Link } from 'react-router-dom';
import { isAuthenticated, getRole } from '../utils/auth';

const Home = () => {
  const authenticated = isAuthenticated();
  const role = getRole();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center">
      <div className="text-center text-white px-4">
        <h1 className="text-6xl font-bold mb-6">GALTech Quiz Hub</h1>
        <p className="text-2xl mb-8">Test your knowledge and improve your skills</p>
        {authenticated ? (
          <div className="space-x-4">
            <Link
              to={role === 'admin' ? '/admin' : '/student'}
              className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition inline-block"
            >
              Go to Dashboard
            </Link>
            <Link
              to="/categories"
              className="bg-indigo-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-800 transition inline-block"
            >
              Browse Categories
            </Link>
          </div>
        ) : (
          <div className="space-x-4">
            <Link
              to="/login"
              className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition inline-block"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="bg-indigo-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-800 transition inline-block"
            >
              Register
            </Link>
          </div>
        )}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="bg-white/10 backdrop-blur-lg p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-2">📚 Multiple Categories</h3>
            <p className="text-sm">Explore quizzes across various topics</p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-2">📊 Track Progress</h3>
            <p className="text-sm">Monitor your performance over time</p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-2">🎯 Instant Feedback</h3>
            <p className="text-sm">Get detailed explanations for each answer</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
