import React, { useState } from 'react';
import './App.css';
import MainMenu from './Components/MainMenu'
import Game from './Components/Game';
import Results from './Components/Results';
import { carsData, allBrands } from './Components/carsData'

function App() {
  const [screen, setScreen] = useState('menu'); // 'menu', 'game', 'results'
  const [difficulty, setDifficulty] = useState(null);
  const [correctAnswers, setCorrectAnswers] = useState(0);

  const startGame = (level) => {
    setDifficulty(level);
    setCorrectAnswers(0);
    setScreen('game');
  };

  const finishGame = (score) => {
    setCorrectAnswers(score);
    setScreen('results');
  };

  const backToMenu = () => {
    setScreen('menu');
    setDifficulty(null);
    setCorrectAnswers(0);
  };

  return (
    <div className="App">
      {screen === 'menu' && (
        <MainMenu 
          carsData={carsData}
          onStartGame={startGame} 
        />
      )}
      {screen === 'game' && (
        <Game 
          difficulty={difficulty}
          carsData={carsData}
          allBrands={allBrands}
          onFinish={finishGame}
        />
      )}
      {screen === 'results' && (
        <Results 
          correctAnswers={correctAnswers}
          onBackToMenu={backToMenu}
        />
      )}
    </div>
  );
}

export default App;
