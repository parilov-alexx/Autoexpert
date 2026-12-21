import React, { useState, useEffect, useRef } from 'react';
import './Game.css';

const TOTAL_QUESTIONS = 10;
const TIME_PER_QUESTION = 10;

const Game = ({ difficulty, carsData, allBrands, onFinish }) => {
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TIME_PER_QUESTION);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [options, setOptions] = useState([]);
  const [isLocked, setIsLocked] = useState(false);

  const timerRef = useRef(null);
  const scoreRef = useRef(0); // 👈 дублируем счёт в ref, чтобы всегда читать актуальное значение

  const shuffle = (array) => {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };

  useEffect(() => {
    const pool = shuffle(carsData[difficulty]);
    setQuestions(pool.slice(0, TOTAL_QUESTIONS));
    scoreRef.current = 0;
    setScore(0);
  }, [difficulty, carsData]);

  useEffect(() => {
    if (questions.length === 0) return;
    const currentCar = questions[currentQuestion];
    if (!currentCar) return;

    const correctBrand = currentCar.brand;
    const wrongBrands = shuffle(
      allBrands.filter((brand) => brand !== correctBrand)
    ).slice(0, 3);

    setOptions(shuffle([correctBrand, ...wrongBrands]));
    setSelectedAnswer(null);
    setFeedback(null);
    setIsLocked(false);
    setTimeLeft(TIME_PER_QUESTION);
  }, [currentQuestion, questions, allBrands]);

  useEffect(() => {
    if (isLocked || questions.length === 0) return;

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          handleTimeout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [currentQuestion, isLocked, questions.length]);

  const handleTimeout = () => {
    if (isLocked) return;
    setIsLocked(true);
    setFeedback('wrong');
    setTimeout(goToNextQuestion, 1000);
  };

  const handleAnswer = (brand) => {
    if (isLocked) return;

    setIsLocked(true);
    setSelectedAnswer(brand);
    if (timerRef.current) clearInterval(timerRef.current);

    const currentCar = questions[currentQuestion];
    const isCorrect = brand === currentCar.brand;

    if (isCorrect) {
      // 👈 обновляем и state, и ref синхронно
      scoreRef.current += 1;
      setScore(scoreRef.current);
      setFeedback('correct');
    } else {
      setFeedback('wrong');
    }

    setTimeout(goToNextQuestion, 1000);
  };

  const goToNextQuestion = () => {
    if (currentQuestion + 1 >= TOTAL_QUESTIONS) {
      // 👈 используем ref — там всегда актуальное значение
      onFinish(scoreRef.current);
    } else {
      setCurrentQuestion((prev) => prev + 1);
    }
  };

  if (questions.length === 0) {
    return <div className="game">Загрузка...</div>;
  }

  const currentCar = questions[currentQuestion];

  return (
    <div className="game">
      <div className="game__header">
        <div className="game__progress">
          Вопрос {currentQuestion + 1} / {TOTAL_QUESTIONS}
        </div>
        <div className={`game__timer ${timeLeft <= 3 ? 'warning' : ''}`}>
          ⏱ {timeLeft}s
        </div>
      </div>

      <div className="game__image-container">
        <img
          src={currentCar.image}
          alt="Угадай марку"
          className="game__image"
        />
      </div>

      <div className="game__question">
        Какая марка у этого автомобиля?
      </div>

      <div className="game__options">
        {options.map((brand, index) => {
          let buttonClass = 'game__option';
          if (isLocked) {
            if (brand === selectedAnswer) {
              buttonClass += feedback === 'correct' ? ' correct' : ' wrong';
            } else if (brand === currentCar.brand && feedback === 'wrong') {
              buttonClass += ' correct';
            }
          }
          return (
            <button
              key={index}
              className={buttonClass}
              onClick={() => handleAnswer(brand)}
              disabled={isLocked}
            >
              {brand}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Game;