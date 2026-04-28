import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const questions = [
  {
    question: 'What is the capital of India?',
    options: ['Mumbai', 'Delhi', 'Kolkata', 'Chennai'],
    answer: 'Delhi'
  },
  {
    question: 'Which language runs in a web browser?',
    options: ['Python', 'Java', 'C', 'JavaScript'],
    answer: 'JavaScript'
  },
  {
    question: 'What does CSS stand for?',
    options: [
      'Central Style Sheets',
      'Cascading Style Sheets',
      'Cascading Simple Sheets',
      'Cars SUVs Sailboats'
    ],
    answer: 'Cascading Style Sheets'
  },
  {
    question: 'What year was React first released?',
    options: ['2010', '2013', '2015', '2018'],
    answer: '2013'
  }
];

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selected, setSelected] = useState(null);

  const handleAnswerClick = (option) => {
    setSelected(option);

    setTimeout(() => {
      if (option === questions[currentQuestion].answer) {
        setScore((prev) => prev + 1);
      }

      const next = currentQuestion + 1;
      if (next < questions.length) {
        setCurrentQuestion(next);
        setSelected(null);
      } else {
        setShowScore(true);
      }
    }, 500);
  };

  const progress = ((currentQuestion) / questions.length) * 100;

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div
        className="card shadow-lg p-4 rounded-4"
        style={{ width: '420px' }}
      >
        {showScore ? (
          <div className="text-center">
            <h2 className="mb-3">Quiz Completed</h2>
            <div className="display-5 fw-bold text-primary">
              {score} / {questions.length}
            </div>
            <button
              className="btn btn-dark mt-4"
              onClick={() => {
                setCurrentQuestion(0);
                setScore(0);
                setShowScore(false);
              }}
            >
              Restart Quiz
            </button>
          </div>
        ) : (
          <div>
            {/* Progress Bar */}
            <div className="progress mb-3" style={{ height: '8px' }}>
              <div
                className="progress-bar"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="mb-3 text-muted small">
              Question {currentQuestion + 1} of {questions.length}
            </div>

            <h5 className="mb-4 fw-semibold">
              {questions[currentQuestion].question}
            </h5>

            <div className="d-grid gap-2">
              {questions[currentQuestion].options.map((option, index) => {
                const isCorrect = option === questions[currentQuestion].answer;
                const isSelected = selected === option;

                let btnClass = 'btn btn-outline-primary text-start';

                if (selected) {
                  if (isSelected && isCorrect) btnClass = 'btn btn-success';
                  else if (isSelected && !isCorrect) btnClass = 'btn btn-danger';
                  else if (isCorrect) btnClass = 'btn btn-success opacity-75';
                }

                return (
                  <button
                    key={index}
                    className={btnClass}
                    onClick={() => handleAnswerClick(option)}
                    disabled={!!selected}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
