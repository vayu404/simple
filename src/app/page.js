'use client';

import { useState } from 'react';
import styles from './page.module.css';

export default function Home() {
  const [targetNumber, setTargetNumber] = useState(Math.floor(Math.random() * 100) + 1);
  const [guess, setGuess] = useState('');
  const [message, setMessage] = useState('1에서 100 사이의 숫자를 맞춰보세요.');
  const [gameOver, setGameOver] = useState(false);

  const handleGuess = (e) => {
    e.preventDefault();
    const guessedNumber = parseInt(guess, 10);

    if (isNaN(guessedNumber)) {
      setMessage('유효한 숫자를 입력해주세요.');
      return;
    }

    if (guessedNumber > targetNumber) {
      setMessage('⬇️ 더 작은 숫자입니다!');
    } else if (guessedNumber < targetNumber) {
      setMessage('⬆️ 더 큰 숫자입니다!');
    } else {
      setMessage(`🎉 정답입니다! 숫자는 ${targetNumber}였습니다.`);
      setGameOver(true);
    }
    setGuess('');
  };

  const handleReset = () => {
    setTargetNumber(Math.floor(Math.random() * 100) + 1);
    setGuess('');
    setMessage('새로운 게임이 시작되었습니다. 1에서 100 사이의 숫자를 맞춰보세요.');
    setGameOver(false);
  };

  return (
    <main className={styles.main}>
      <h1 className={styles.title}>숫자 맞추기 게임</h1>
      <p className={styles.description}>{message}</p>
      
      {!gameOver ? (
        <form onSubmit={handleGuess} className={styles.form}>
          <input
            type="number"
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            className={styles.input}
            min="1"
            max="100"
            required
          />
          <button type="submit" className={styles.button}>추측하기</button>
        </form>
      ) : (
        <button onClick={handleReset} className={styles.button}>다시 시작</button>
      )}
    </main>
  );
}