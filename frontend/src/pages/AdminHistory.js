import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllAttempts } from '../api/api';

const AdminHistory = () => {
  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterCategory, setFilterCategory] = useState('');
  const [filterStudent, setFilterStudent] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    loadAttempts();
  }, []);

  const loadAttempts = async () => {
    try {
      const data = await getAllAttempts();
      setAttempts(data);
    } catch (error) {
      console.error('Failed to load attempts:', error);
      if (error.response?.status === 401 || error.response?.status === 403) {
        localStorage.clear();
        navigate('/login');
      } else {
        alert('Failed to load quiz attempts');
      }
    } finally {
      setLoading(false);
    }
  };

  // Get unique categories and students for filters
  const categories = [...new Set(attempts.map(a => a.category_name))].sort();
  const students = [...new Set(attempts.map(a => a.username))].sort();

  // Filter attempts
  const filteredAttempts = attempts.filter(attempt => {
    const matchCategory = !filterCategory || attempt.category_name === filterCategory;
    const matchStudent = !filterStudent || attempt.username.toLowerCase().includes(filterStudent.toLowerCase());
    return matchCategory && matchStudent;
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-gray-800">All Quiz Attempts</h2>
          <button
            onClick={() => navigate('/admin')}
            className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition"
          >
            Back to Dashboard
          </button>
        </div>

        {/* Filters */}
        <div className="bg-white p-4 rounded-lg shadow-md mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Category</label>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Student</label>
              <input
                type="text"
                placeholder="Search by student name..."
                value={filterStudent}
                onChange={(e) => setFilterStudent(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Attempts Table */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Student</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Email</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Category</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Score</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Percentage</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredAttempts.length > 0 ? (
                  filteredAttempts.map((attempt) => {
                    const percentage = ((attempt.score / attempt.total_questions) * 100).toFixed(1);
                    return (
                      <tr key={attempt.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{attempt.id}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {attempt.username}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{attempt.user_email}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                          {attempt.category_name}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                          {attempt.score}/{attempt.total_questions}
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
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                          {new Date(attempt.created_at).toLocaleString()}
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="7" className="px-6 py-8 text-center text-gray-500">
                      No quiz attempts found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Summary */}
        <div className="mt-6 bg-white p-4 rounded-lg shadow-md">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <span className="text-gray-600">Total Attempts: </span>
              <span className="font-semibold text-gray-800">{attempts.length}</span>
            </div>
            <div>
              <span className="text-gray-600">Filtered: </span>
              <span className="font-semibold text-gray-800">{filteredAttempts.length}</span>
            </div>
            <div>
              <span className="text-gray-600">Average Score: </span>
              <span className="font-semibold text-gray-800">
                {attempts.length > 0
                  ? ((attempts.reduce((sum, a) => sum + (a.score / a.total_questions) * 100, 0) / attempts.length)).toFixed(1)
                  : 0}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminHistory;



