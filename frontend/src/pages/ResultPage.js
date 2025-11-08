import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const ResultPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { result, questions } = location.state || {};

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl mb-4">No result data available.</p>
          <button
            onClick={() => navigate('/student')}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const { score, total_questions, percentage, results } = result;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Score Summary */}
        <div className="bg-white rounded-lg shadow-xl p-8 mb-6 text-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Quiz Complete!</h2>
          <div className="text-6xl font-bold text-blue-600 mb-2">{score}/{total_questions}</div>
          <div className="text-2xl text-gray-600 mb-6">{percentage}%</div>
          <div className="w-full bg-gray-200 rounded-full h-4 mb-4">
            <div
              className={`h-4 rounded-full transition-all ${
                percentage >= 70 ? 'bg-green-600' : percentage >= 50 ? 'bg-yellow-500' : 'bg-red-500'
              }`}
              style={{ width: `${percentage}%` }}
            ></div>
          </div>
          <p className="text-lg text-gray-700">
            {percentage >= 70
              ? 'Excellent work! 🎉'
              : percentage >= 50
              ? 'Good job! Keep practicing! 👍'
              : 'Keep studying! You can do better! 💪'}
          </p>
        </div>

        {/* Detailed Results */}
        <div className="bg-white rounded-lg shadow-xl p-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Question Review</h3>
          <div className="space-y-6">
            {results.map((item, index) => (
              <div
                key={index}
                className={`p-6 rounded-lg border-2 ${
                  item.is_correct ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <h4 className="text-lg font-semibold text-gray-800">
                    Question {index + 1}
                  </h4>
                  {item.is_correct ? (
                    <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Correct ✓
                    </span>
                  ) : (
                    <span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Incorrect ✗
                    </span>
                  )}
                </div>
                <p className="text-gray-700 mb-4">{item.question_text}</p>
                <div className="space-y-2">
                  <div>
                    <span className="font-semibold text-gray-700">Your Answer: </span>
                    <span
                      className={item.is_correct ? 'text-green-700 font-semibold' : 'text-red-700 font-semibold'}
                    >
                      {item.selected_answer || 'Not answered'}
                    </span>
                  </div>
                  {!item.is_correct && (
                    <div>
                      <span className="font-semibold text-gray-700">Correct Answer: </span>
                      <span className="text-green-700 font-semibold">{item.correct_answer}</span>
                    </div>
                  )}
                  {item.explanation && (
                    <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                      <span className="font-semibold text-blue-800">Explanation: </span>
                      <span className="text-blue-700">{item.explanation}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex justify-center space-x-4">
          <button
            onClick={() => navigate('/student')}
            className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition font-semibold"
          >
            Back to Dashboard
          </button>
          <button
            onClick={() => navigate('/categories')}
            className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition font-semibold"
          >
            Take Another Quiz
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultPage;



