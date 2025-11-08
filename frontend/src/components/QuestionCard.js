import React from 'react';

const QuestionCard = ({ question, selectedAnswer, onAnswerSelect, questionNumber, totalQuestions }) => {
  const options = [
    { key: 'A', value: question.option_a },
    { key: 'B', value: question.option_b },
    { key: 'C', value: question.option_c },
    { key: 'D', value: question.option_d },
  ];

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
      <div className="mb-4">
        <span className="text-sm font-medium text-gray-500">
          Question {questionNumber} of {totalQuestions}
        </span>
      </div>
      <h3 className="text-xl font-semibold text-gray-800 mb-6">{question.question_text}</h3>
      <div className="space-y-3">
        {options.map((option) => {
          const isSelected = selectedAnswer === option.key;
          return (
            <button
              key={option.key}
              onClick={() => onAnswerSelect(option.key)}
              className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                isSelected
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'
              }`}
            >
              <span className="font-semibold text-blue-600 mr-3">{option.key}.</span>
              <span className="text-gray-800">{option.value}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QuestionCard;



