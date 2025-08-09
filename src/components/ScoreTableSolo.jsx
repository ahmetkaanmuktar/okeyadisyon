import React, { useState } from 'react';

const ScoreTableSolo = ({ players, scores, setScores, targetRounds, onReset }) => {
  const [currentRound, setCurrentRound] = useState(['', '', '', '']);
  const [error, setError] = useState('');

  const validateScore = (value) => {
    if (value === '') return true;
    const num = Number(value);
    return !isNaN(num) && num >= 0 && num <= 999 && Number.isInteger(num);
  };

  const handleScoreChange = (playerIndex, value) => {
    if (validateScore(value)) {
      const newRound = [...currentRound];
      newRound[playerIndex] = value;
      setCurrentRound(newRound);
      setError('');
    } else {
      setError('Skorlar 0-999 arası tam sayı olmalıdır');
    }
  };

  const addRound = () => {
    // Tüm skorların dolu olduğunu kontrol et
    if (currentRound.some(score => score === '')) {
      setError('Lütfen tüm oyuncuların skorlarını girin');
      return;
    }

    // Skorları sayıya çevir
    const roundScores = currentRound.map(score => Number(score));
    
    // Yeni el ekle
    const newScores = [...scores, roundScores];
    setScores(newScores);
    
    // Mevcut el sıfırla
    setCurrentRound(['', '', '', '']);
    setError('');
  };

  const undoLastRound = () => {
    if (scores.length > 0) {
      const newScores = scores.slice(0, -1);
      setScores(newScores);
    }
  };

  const calculateTotals = () => {
    return players.map((_, playerIndex) => 
      scores.reduce((total, round) => total + (round[playerIndex] || 0), 0)
    );
  };

  const totals = calculateTotals();
  const isGameComplete = scores.length >= targetRounds;

  return (
    <div className="max-w-6xl mx-auto">
      <div className="card p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <h2 className="text-xl font-semibold">
            Skor Tablosu - Tekli Mod ({scores.length}/{targetRounds} El)
          </h2>
          <div className="flex gap-2">
            <button
              onClick={undoLastRound}
              disabled={scores.length === 0}
              className="btn-secondary text-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ↶ Geri Al
            </button>
            <button
              onClick={onReset}
              className="btn-secondary text-sm"
            >
              🔄 Sıfırla
            </button>
          </div>
        </div>

        {/* Oyuncu İsimleri */}
        <div className="mb-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <div className="grid grid-cols-4 gap-2 text-center font-medium">
            {players.map((name, index) => (
              <div key={index} className="truncate">
                {name || `Oyuncu ${index + 1}`}
              </div>
            ))}
          </div>
        </div>

        {/* Skor Tablosu */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100 dark:bg-gray-700">
                <th className="border border-gray-300 dark:border-gray-600 px-2 py-2 text-sm font-medium">
                  El
                </th>
                {players.map((name, index) => (
                  <th key={index} className="border border-gray-300 dark:border-gray-600 px-2 py-2 text-sm font-medium">
                    {name.length > 8 ? name.substring(0, 8) + '...' : name}
                  </th>
                ))}
                <th className="border border-gray-300 dark:border-gray-600 px-2 py-2 text-sm font-medium">
                  Toplam
                </th>
              </tr>
            </thead>
            <tbody>
              {/* Tamamlanan eller */}
              {scores.map((round, roundIndex) => (
                <tr key={roundIndex} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="border border-gray-300 dark:border-gray-600 px-2 py-2 text-center font-medium">
                    {roundIndex + 1}
                  </td>
                  {round.map((score, playerIndex) => (
                    <td key={playerIndex} className="border border-gray-300 dark:border-gray-600 px-2 py-2 text-center">
                      {score}
                    </td>
                  ))}
                  <td className="border border-gray-300 dark:border-gray-600 px-2 py-2 text-center font-medium">
                    {round.reduce((sum, score) => sum + score, 0)}
                  </td>
                </tr>
              ))}

              {/* Mevcut el (henüz tamamlanmamış) */}
              {!isGameComplete && (
                <tr className="bg-yellow-50 dark:bg-yellow-900/20">
                  <td className="border border-gray-300 dark:border-gray-600 px-2 py-2 text-center font-medium">
                    {scores.length + 1}
                  </td>
                  {currentRound.map((score, playerIndex) => (
                    <td key={playerIndex} className="border border-gray-300 dark:border-gray-600 px-1 py-1">
                      <input
                        type="number"
                        value={score}
                        onChange={(e) => handleScoreChange(playerIndex, e.target.value)}
                        className="w-full px-2 py-1 text-center border-0 bg-transparent focus:bg-white dark:focus:bg-gray-800 rounded"
                        placeholder="0"
                        min="0"
                        max="999"
                      />
                    </td>
                  ))}
                  <td className="border border-gray-300 dark:border-gray-600 px-2 py-2 text-center">
                    {currentRound.every(score => score !== '') 
                      ? currentRound.reduce((sum, score) => sum + Number(score), 0)
                      : '-'
                    }
                  </td>
                </tr>
              )}

              {/* Toplam satırı */}
              <tr className="bg-primary-100 dark:bg-primary-900/30 font-bold">
                <td className="border border-gray-300 dark:border-gray-600 px-2 py-2 text-center">
                  TOPLAM
                </td>
                {totals.map((total, playerIndex) => (
                  <td key={playerIndex} className="border border-gray-300 dark:border-gray-600 px-2 py-2 text-center">
                    {total}
                  </td>
                ))}
                <td className="border border-gray-300 dark:border-gray-600 px-2 py-2 text-center">
                  {totals.reduce((sum, total) => sum + total, 0)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Hata mesajı */}
        {error && (
          <div className="mt-4 p-3 bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-700 rounded-lg">
            <p className="text-red-700 dark:text-red-300 text-sm">{error}</p>
          </div>
        )}

        {/* Kontrol butonları */}
        {!isGameComplete && (
          <div className="mt-6 flex justify-center">
            <button
              onClick={addRound}
              disabled={currentRound.some(score => score === '')}
              className={`px-6 py-2 rounded-lg font-medium ${
                currentRound.some(score => score === '')
                  ? 'bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                  : 'btn-primary'
              }`}
            >
              ✅ El Ekle
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ScoreTableSolo;