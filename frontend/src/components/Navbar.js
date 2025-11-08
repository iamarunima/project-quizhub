import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { logout, isAuthenticated, getRole, getUsername } from '../utils/auth';

const Navbar = () => {
  const navigate = useNavigate();
  const authenticated = isAuthenticated();
  const role = getRole();
  const username = getUsername();

  const handleLogout = () => {
    logout();
  };

  return (
    <nav className="bg-indigo-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" className="text-xl font-bold hover:text-indigo-200">
              GALTech Quiz Hub
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            {authenticated ? (
              <>
                <span className="text-sm">Welcome, {username}</span>
                <span className="text-sm bg-indigo-700 px-3 py-1 rounded-full">
                  {role === 'admin' ? '👑 Admin' : '👤 Student'}
                </span>
                {role === 'admin' ? (
                  <Link
                    to="/admin"
                    className="px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
                  >
                    Dashboard
                  </Link>
                ) : (
                  <Link
                    to="/student"
                    className="px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
                  >
                    Dashboard
                  </Link>
                )}
                <Link
                  to="/categories"
                  className="px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
                >
                  Categories
                </Link>
                <button
                  onClick={handleLogout}
                  className="bg-red-600 px-4 py-2 rounded-lg hover:bg-red-700 transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-indigo-700 px-4 py-2 rounded-lg hover:bg-indigo-800 transition"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
