import React from 'react';
import './Results.css';

const Results = ({ correctAnswers, onBackToMenu }) => {
  const getTitle = () => {
    if (correctAnswers <= 4) {
      return 'Пешеход';
    } else if (correctAnswers <= 7) {
      return 'Автолюбитель';
    } else if (correctAnswers <= 9) {
      return 'Знаток авто';
    } else {
      return 'Профи';
    }
  };

  const getDescription = () => {
    if (correctAnswers <= 4) {
      return 'Вам стоит немного подтянуть знания марок автомобилей';
    } else if (correctAnswers <= 7) {
      return 'Неплохой результат! Вы разбираетесь в автомобилях';
    } else if (correctAnswers <= 9) {
      return 'Отличный результат! Вы прекрасно знаете автомобили!';
    } else {
      return 'Безупречно! Вы настоящий эксперт по автомобилям';
    }
  };

  const getEmoji = () => {
    if (correctAnswers <= 4) return '⛔';
    if (correctAnswers <= 7) return '🚦';
    if (correctAnswers <= 9) return '🤓';
    return '🏆';
  };

  return (
    <div className="results">
      <div className="results__card">
        <div className="results__emoji">{getEmoji()}</div>
        
        <h1 className="results__title">
          Поздравляю, вы — {getTitle()}!
        </h1>

        <div className="results__score">
          <div className="results__score-number">{correctAnswers}</div>
          <div className="results__score-label">из 10 правильных ответов</div>
        </div>

        <p className="results__description">
          {getDescription()}
        </p>

        <button className="results__button" onClick={onBackToMenu}>
           Играть снова
        </button>
      </div>
    </div>
  );
};

export default Results;