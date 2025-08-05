import React, { useState } from "react";

export default function SettingsModal({ settings, onSave, onClose }) {
  const [cardCount, setCardCount] = useState(settings.cardCount);
  const [background, setBackground] = useState(settings.background);

  const save = () => {
    onSave({ cardCount, background });
  };

  return (
    <div className="modal">
      <h2>Paramètres</h2>
      <label>Nombre de cartes :</label>
      <select value={cardCount} onChange={(e) => setCardCount(parseInt(e.target.value))}>
        <option value={4}>4 cartes</option>
        <option value={16}>16 cartes</option>
        <option value={32}>32 cartes</option>
      </select>
      <br />
      <label>Background :</label>
      <select value={background} onChange={(e) => setBackground(e.target.value)}>
        <option value="bg1">Fond 1</option>
        <option value="bg2">Fond 2</option>
      </select>
      <br />
      <button onClick={save}>Enregistrer</button>
      <button onClick={onClose}>Fermer</button>
    </div>
  );
}
