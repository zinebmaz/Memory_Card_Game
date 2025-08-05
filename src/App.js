import React, { useState, useEffect } from "react";
import GameBoard from "./components/GameBoard";
import SettingsModal from "./components/SettingsModal";
import HistoryModal from "./components/HistoryModal";
import "./App.css";

export default function App() {
  const [settings, setSettings] = useState(() => {
    return JSON.parse(localStorage.getItem("memorySettings")) || {
      cardCount: 16,
      background: "bg1",
    };
  });

  const [showSettings, setShowSettings] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  const [history, setHistory] = useState(() => {
    return JSON.parse(localStorage.getItem("memoryHistory")) || [];
  });

  const saveSettings = (newSettings) => {
    setSettings(newSettings);
    localStorage.setItem("memorySettings", JSON.stringify(newSettings));
    setShowSettings(false);
  };

  const addHistory = (gameResult) => {
    const newHistory = [...history, gameResult];
    setHistory(newHistory);
    localStorage.setItem("memoryHistory", JSON.stringify(newHistory));
  };

  return (
    <div className={`app ${settings.background}`}>
      <header>
        <h1>Memory Card Game</h1>
        <nav>
          <button onClick={() => setShowSettings(true)}>⚙️ Paramètres</button>
          <button onClick={() => setShowHistory(true)}>📜 Historique</button>
        </nav>
      </header>

      <GameBoard settings={settings} addHistory={addHistory} />

      {showSettings && (
        <SettingsModal
          settings={settings}
          onSave={saveSettings}
          onClose={() => setShowSettings(false)}
        />
      )}

      {showHistory && (
        <HistoryModal
          history={history}
          onClose={() => setShowHistory(false)}
        />
      )}
    </div>
  );
}
