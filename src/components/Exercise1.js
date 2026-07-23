import React from 'react';
import Message from './Message';
import GuessForm from './GuessForm';
import { useGuessGame } from '../hooks/useGuessGame'; 
import './Exercise1.css';

const Exercise1 = () => {

  const {
    guess, setGuess, attemptsLeft, message, messageType, isGameOver, initGame, handleGuess
  } = useGuessGame();

  return (
    <div className="app-container">
      <h2>Bài 1: Trò Chơi Đoán Số</h2>
      
      <div className="stats">
        <p>Số lượt còn lại: <strong>{attemptsLeft}</strong></p>
      </div>

      <Message message={message} type={messageType} />

      <GuessForm 
        guess={guess} 
        onGuessChange={(e) => setGuess(e.target.value)} 
        onSubmit={handleGuess} 
        isGameOver={isGameOver} 
      />

      {isGameOver && (
        <button className="restart-btn" onClick={initGame}>
          Chơi lại
        </button>
      )}
    </div>
  );
};

export default Exercise1;