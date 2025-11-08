import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAdminOverview, getCategories } from '../api/api';

const AdminDashboard = () => {
  const [overview, setOverview] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [overviewData, categoriesData] = await Promise.all([
        getAdminOverview(),
        getCategories()
      ]);
      setOverview(overviewData);
      setCategories(categoriesData);
    } catch (error) {
      alert('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Admin Dashboard</h2>

        {/* Statistics Cards */}
        {overview && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-sm font-medium text-gray-500 mb-2">Total Students</h3>
              <p className="text-3xl font-bold text-blue-600">{overview.total_users}</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-sm font-medium text-gray-500 mb-2">Total Attempts</h3>
              <p className="text-3xl font-bold text-green-600">{overview.total_attempts}</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-sm font-medium text-gray-500 mb-2">Categories</h3>
              <p className="text-3xl font-bold text-purple-600">{overview.total_categories}</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-sm font-medium text-gray-500 mb-2">Questions</h3>
              <p className="text-3xl font-bold text-orange-600">{overview.total_questions}</p>
            </div>
          </div>
        )}

        {/* Average Score */}
        {overview && (
          <div className="bg-white p-6 rounded-lg shadow-md mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Average Score</h3>
            <div className="text-4xl font-bold text-indigo-600">{overview.average_score}%</div>
          </div>
        )}

        {/* Category Statistics */}
        {overview && overview.category_stats && overview.category_stats.length > 0 && (
          <div className="bg-white p-6 rounded-lg shadow-md mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Category Performance</h3>
            <div className="space-y-4">
              {overview.category_stats.map((stat, index) => (
                <div key={index} className="border-b border-gray-200 pb-4 last:border-0">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-gray-700">{stat.category_name}</span>
                    <span className="text-sm text-gray-500">{stat.attempts_count} attempts</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${stat.avg_score}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-semibold text-gray-700">{stat.avg_score.toFixed(1)}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <button
              onClick={() => navigate('/add-question')}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-semibold"
            >
              ➕ Add Question
            </button>
            <button
              onClick={() => navigate('/categories')}
              className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition font-semibold"
            >
              📁 Manage Categories
            </button>
            <button
              onClick={() => navigate('/admin/students')}
              className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition font-semibold"
            >
              👥 View Students
            </button>
            <button
              onClick={() => navigate('/admin/history')}
              className="bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition font-semibold"
            >
              📊 View All History
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
