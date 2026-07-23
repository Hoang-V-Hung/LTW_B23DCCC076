import React from 'react';

const GuessForm = ({ guess, onGuessChange, onSubmit, isGameOver }) => {
  return (
    <form onSubmit={onSubmit} className="guess-form">
      <input
        type="number"
        value={guess}
        onChange={onGuessChange}
        disabled={isGameOver}
        placeholder="Nhập số dự đoán..."
        autoFocus
      />
      <button type="submit" disabled={isGameOver}>
        Đoán
      </button>
    </form>
  );
};

export default GuessForm;