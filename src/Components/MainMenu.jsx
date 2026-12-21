import React, { useState } from 'react';
import './MainMenu.css';
import Carousel from './Carousel';

const MainMenu = ({ carsData, onStartGame }) => {
  const [selectedDifficulty, setSelectedDifficulty] = useState(null);

  // Собираем все фото для карусели
  const allImages = [
    ...carsData.easy.map(car => car.image),
    ...carsData.hard.map(car => car.image)
  ];

  const handleStart = () => {
    if (selectedDifficulty) {
      onStartGame(selectedDifficulty);
    }
  };

  return (
    <div className="main-menu">
      <h1 className="main-menu__title">Автолюбитель</h1>
      
      <div className="main-menu__carousel">
        <Carousel images={allImages} />
      </div>

      <p className="main-menu__subtitle">
        Насколько хорошо ты знаешь марки автомобилей?
      </p>

      <div className="main-menu__difficulty">
        <h2 className="main-menu__difficulty-title">Выбери уровень сложности:</h2>
        <div className="main-menu__buttons">
          <button
            className={`difficulty-button ${selectedDifficulty === 'easy' ? 'active' : ''}`}
            onClick={() => setSelectedDifficulty('easy')}
          >
            Простой
          </button>
          <button
            className={`difficulty-button ${selectedDifficulty === 'hard' ? 'active' : ''}`}
            onClick={() => setSelectedDifficulty('hard')}
          >
            Сложный
          </button>
        </div>
      </div>

      <button
        className="start-button"
        onClick={handleStart}
        disabled={!selectedDifficulty}
      >
        Старт игры
      </button>

      <p className="main-menu__hint">
        {!selectedDifficulty && 'Выберите уровень сложности'}
      </p>
    </div>
  );
};

export default MainMenu;