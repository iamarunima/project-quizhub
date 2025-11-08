import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCategories, getAttemptHistory } from '../api/api';

const StudentDashboard = () => {
  const [categories, setCategories] = useState([]);
  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }

      const [categoriesData, attemptsData] = await Promise.all([
        getCategories(),
        getAttemptHistory()
      ]);
      setCategories(categoriesData);
      setAttempts(attemptsData);
    } catch (error) {
      console.error('Failed to load data:', error);
      // If unauthorized, redirect to login
      if (error.response?.status === 401 || error.response?.status === 403) {
        localStorage.clear();
        navigate('/login');
      } else {
        alert('Failed to load data. Please try refreshing the page.');
      }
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
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Student Dashboard</h2>

        {/* Categories Section */}
        <div className="mb-8">
          <h3 className="text-2xl font-semibold text-gray-700 mb-4">Available Quizzes</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition cursor-pointer"
                onClick={() => navigate(`/quiz/${cat.id}`)}
              >
                <h4 className="text-xl font-semibold mb-2 text-gray-800">{cat.name}</h4>
                <p className="text-gray-600 mb-4">{cat.description || 'No description'}</p>
                <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition">
                  Start Quiz
                </button>
              </div>
            ))}
          </div>
          {categories.length === 0 && (
            <p className="text-gray-500 text-center py-8">No quizzes available yet.</p>
          )}
        </div>

        {/* Attempt History */}
        <div>
          <h3 className="text-2xl font-semibold text-gray-700 mb-4">Your Quiz History</h3>
          {attempts.length > 0 ? (
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Category</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Score</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Percentage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {attempts.map((attempt) => {
                    const percentage = ((attempt.score / attempt.total_questions) * 100).toFixed(1);
                    return (
                      <tr key={attempt.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {attempt.category_name}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                          {attempt.score}/{attempt.total_questions}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                          {new Date(attempt.created_at).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-semibold ${
                              percentage >= 70
                                ? 'bg-green-100 text-green-800'
                                : percentage >= 50
                                ? 'bg-yellow-100 text-yellow-800'
                                : 'bg-red-100 text-red-800'
                            }`}
                          >
                            {percentage}%
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <p className="text-gray-500">You haven't taken any quizzes yet.</p>
              <p className="text-gray-400 mt-2">Start by selecting a quiz above!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
