import React from "react";

export default function HistoryModal({ history, onClose }) {
  return (
    <div className="modal">
      <h2>Historique</h2>
      <ul>
        {history.map((h, i) => (
          <li key={i}>
            {h.date} - Score: {h.score} - Temps: {h.time}s
          </li>
        ))}
      </ul>
      <button onClick={onClose}>Fermer</button>
    </div>
  );
}
