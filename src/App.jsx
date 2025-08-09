import React, { useState, useEffect } from 'react';
import GameSettings from './components/GameSettings';
import ScoreTableSolo from './components/ScoreTableSolo';
import ScoreTableTeams from './components/ScoreTableTeams';
import MilestoneBanner from './components/MilestoneBanner';
import Header from './components/Header';

const STORAGE_KEY = 'okey-game-data';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameMode, setGameMode] = useState('solo'); // 'solo' or 'teams'
  const [targetRounds, setTargetRounds] = useState(7);
  const [players, setPlayers] = useState({
    solo: ['', '', '', ''],
    teams: {
      teamA: { name: '', players: ['', ''] },
      teamB: { name: '', players: ['', ''] }
    }
  });
  const [scores, setScores] = useState({
    solo: [],
    teams: []
  });
  const [showMilestone, setShowMilestone] = useState(false);
  const [milestoneData, setMilestoneData] = useState(null);
  const [winner, setWinner] = useState(null);

  // LocalStorage'dan veri yükleme
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      try {
        const data = JSON.parse(savedData);
        setDarkMode(data.darkMode || false);
        setGameStarted(data.gameStarted || false);
        setGameMode(data.gameMode || 'solo');
        setTargetRounds(data.targetRounds || 7);
        setPlayers(data.players || {
          solo: ['', '', '', ''],
          teams: {
            teamA: { name: '', players: ['', ''] },
            teamB: { name: '', players: ['', ''] }
          }
        });
        setScores(data.scores || { solo: [], teams: [] });
      } catch (error) {
        console.error('LocalStorage verisi yüklenirken hata:', error);
      }
    }

    // Dark mode sistem tercihini kontrol et
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setDarkMode(true);
    }
  }, []);

  // LocalStorage'a veri kaydetme
  useEffect(() => {
    const gameData = {
      darkMode,
      gameStarted,
      gameMode,
      targetRounds,
      players,
      scores
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(gameData));
  }, [darkMode, gameStarted, gameMode, targetRounds, players, scores]);

  // Dark mode toggle
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Milestone kontrolü
  useEffect(() => {
    if (gameStarted && scores[gameMode].length > 0) {
      const milestoneRound = targetRounds - 1;
      if (scores[gameMode].length === milestoneRound) {
        const totals = calculateTotals();
        setMilestoneData(totals);
        setShowMilestone(true);
      }
    }
  }, [scores, gameStarted, gameMode, targetRounds]);

  // Kazanan kontrolü
  useEffect(() => {
    if (gameStarted && scores[gameMode].length === targetRounds) {
      const totals = calculateTotals();
      let winner = null;
      
      if (gameMode === 'solo') {
        const maxScore = Math.max(...totals);
        const winnerIndex = totals.indexOf(maxScore);
        winner = {
          type: 'player',
          name: players.solo[winnerIndex],
          score: maxScore
        };
      } else {
        winner = totals[0] > totals[1] 
          ? { type: 'team', name: players.teams.teamA.name, score: totals[0] }
          : { type: 'team', name: players.teams.teamB.name, score: totals[1] };
      }
      
      setWinner(winner);
    }
  }, [scores, gameStarted, gameMode, targetRounds, players]);

  const calculateTotals = () => {
    if (gameMode === 'solo') {
      return [0, 1, 2, 3].map(playerIndex => 
        scores.solo.reduce((total, round) => total + (round[playerIndex] || 0), 0)
      );
    } else {
      return [0, 1].map(teamIndex => 
        scores.teams.reduce((total, round) => total + (round[teamIndex] || 0), 0)
      );
    }
  };

  const startGame = () => {
    setGameStarted(true);
    setShowMilestone(false);
    setWinner(null);
  };

  const resetGame = () => {
    setGameStarted(false);
    setScores({ solo: [], teams: [] });
    setShowMilestone(false);
    setWinner(null);
    setPlayers({
      solo: ['', '', '', ''],
      teams: {
        teamA: { name: '', players: ['', ''] },
        teamB: { name: '', players: ['', ''] }
      }
    });
  };

  const newGame = () => {
    resetGame();
  };

  const printGame = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header 
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onNewGame={newGame}
        onPrint={printGame}
      />
      
      <main className="container mx-auto px-4 py-6">
        {winner && (
          <div className="mb-6 p-6 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-lg text-center">
            <h2 className="text-2xl font-bold mb-2">🎉 Tebrikler! 🎉</h2>
            <p className="text-lg">
              {winner.name} oyunu kazandı! 
              <span className="block text-xl font-bold">{winner.score} puan</span>
            </p>
          </div>
        )}

        {showMilestone && milestoneData && (
          <MilestoneBanner 
            gameMode={gameMode}
            players={players}
            totals={milestoneData}
            targetRounds={targetRounds}
            onClose={() => setShowMilestone(false)}
          />
        )}

        {!gameStarted ? (
          <GameSettings
            gameMode={gameMode}
            setGameMode={setGameMode}
            targetRounds={targetRounds}
            setTargetRounds={setTargetRounds}
            players={players}
            setPlayers={setPlayers}
            onStartGame={startGame}
          />
        ) : (
          <>
            {gameMode === 'solo' ? (
              <ScoreTableSolo
                players={players.solo}
                scores={scores.solo}
                setScores={(newScores) => setScores(prev => ({ ...prev, solo: newScores }))}
                targetRounds={targetRounds}
                onReset={resetGame}
              />
            ) : (
              <ScoreTableTeams
                teams={players.teams}
                scores={scores.teams}
                setScores={(newScores) => setScores(prev => ({ ...prev, teams: newScores }))}
                targetRounds={targetRounds}
                onReset={resetGame}
              />
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;