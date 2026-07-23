import { useState, useEffect } from 'react';

export const useGuessGame = () => {

  const [targetNumber, setTargetNumber] = useState(0);
  const [guess, setGuess] = useState('');
  const [attemptsLeft, setAttemptsLeft] = useState(10);
  const [message, setMessage] = useState('Hãy nhập một số từ 1 đến 100 để bắt đầu!');
  const [messageType, setMessageType] = useState('info');
  const [isGameOver, setIsGameOver] = useState(false);


  const initGame = () => {
    setTargetNumber(Math.floor(Math.random() * 100) + 1);
    setGuess('');
    setAttemptsLeft(10);
    setMessage('Trò chơi mới đã bắt đầu! Bạn có 10 lượt đoán.');
    setMessageType('info');
    setIsGameOver(false);
  };

  useEffect(() => {
    initGame();
  }, []);


  const handleGuess = (e) => {
    e.preventDefault();
    if (isGameOver || guess === '') return;

    const guessNum = parseInt(guess, 10);
    
    if (isNaN(guessNum) || guessNum < 1 || guessNum > 100) {
      setMessage('Vui lòng nhập một số hợp lệ từ 1 đến 100!');
      setMessageType('error');
      return;
    }

    const newAttempts = attemptsLeft - 1;
    setAttemptsLeft(newAttempts);

    if (guessNum === targetNumber) {
      setMessage('Chúc mừng! Bạn đã đoán đúng!');
      setMessageType('success');
      setIsGameOver(true);
    } else if (newAttempts === 0) {
      setMessage(`Bạn đã hết lượt! Số đúng là ${targetNumber}.`);
      setMessageType('error');
      setIsGameOver(true);
    } else if (guessNum < targetNumber) {
      setMessage('Bạn đoán quá thấp!');
      setMessageType('error');
    } else {
      setMessage('Bạn đoán quá cao!');
      setMessageType('error');
    }
    
    setGuess('');
  };


  return {
    guess,
    setGuess,
    attemptsLeft,
    message,
    messageType,
    isGameOver,
    initGame,
    handleGuess
  };
};