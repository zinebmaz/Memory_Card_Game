import React, { useState, useEffect } from "react";

export default function GameBoard({ settings, addHistory }) {
  const [cards, setCards] = useState([]);
  const [firstCard, setFirstCard] = useState(null);
  const [secondCard, setSecondCard] = useState(null);
  const [score, setScore] = useState(0);
  const [matchedPairs, setMatchedPairs] = useState(0);
  const [time, setTime] = useState(0);
  const [timer, setTimer] = useState(null);

  useEffect(() => {
    startGame();
  }, [settings]);

  const startGame = () => {
    let numPairs = settings.cardCount / 2;
    let newCards = [];
    for (let i = 1; i <= numPairs; i++) {
      newCards.push({ id: `${i}-a`, value: i, revealed: false });
      newCards.push({ id: `${i}-b`, value: i, revealed: false });
    }
    newCards.sort(() => Math.random() - 0.5);
    setCards(newCards);
    setScore(0);
    setMatchedPairs(0);
    setFirstCard(null);
    setSecondCard(null);
    setTime(0);
    if (timer) clearInterval(timer);
    const interval = setInterval(() => setTime((t) => t + 1), 1000);
    setTimer(interval);
  };

  const revealCard = (card) => {
    if (card.revealed || secondCard) return;
    const updatedCards = cards.map((c) =>
      c.id === card.id ? { ...c, revealed: true } : c
    );
    setCards(updatedCards);

    if (!firstCard) {
      setFirstCard(card);
    } else {
      setSecondCard(card);
      checkMatch(firstCard, card, updatedCards);
    }
  };

  const checkMatch = (card1, card2, updatedCards) => {
    if (card1.value === card2.value) {
      setScore((s) => s + 10);
      setMatchedPairs((p) => p + 1);
      setFirstCard(null);
      setSecondCard(null);
      if (matchedPairs + 1 === settings.cardCount / 2) {
        clearInterval(timer);
        addHistory({
          score: score + 10,
          time,
          date: new Date().toLocaleString(),
        });
        alert(`Bravo ! Score: ${score + 10}, Temps: ${time} sec`);
      }
    } else {
      setTimeout(() => {
        const revertedCards = updatedCards.map((c) =>
          c.id === card1.id || c.id === card2.id
            ? { ...c, revealed: false }
            : c
        );
        setCards(revertedCards);
        setFirstCard(null);
        setSecondCard(null);
      }, 800);
    }
  };

  return (
    <div>
      <div className="score-panel">
        <p>Score : {score}</p>
        <p>Temps : {time} sec</p>
        <button onClick={startGame}>🔄 Rejouer</button>
      </div>
      <div
        className="game-board"
        style={{
          gridTemplateColumns: `repeat(${Math.sqrt(settings.cardCount)}, 80px)`,
        }}
      >
        {cards.map((card) => (
          <div
            key={card.id}
            className={`card ${card.revealed ? "revealed" : ""}`}
            onClick={() => revealCard(card)}
          >
            {card.revealed ? card.value : ""}
          </div>
        ))}
      </div>
    </div>
  );
}
