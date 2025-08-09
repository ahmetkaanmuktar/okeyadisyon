import React, { useState } from 'react';

const ScoreTableTeams = ({ teams, scores, setScores, targetRounds, onReset }) => {
  const [currentRound, setCurrentRound] = useState(['', '']);
  const [error, setError] = useState('');

  const validateScore = (value) => {
    if (value === '') return true;
    const num = Number(value);
    return !isNaN(num) && num >= 0 && num <= 999 && Number.isInteger(num);
  };

  const handleScoreChange = (teamIndex, value) => {
    if (validateScore(value)) {
      const newRound = [...currentRound];
      newRound[teamIndex] = value;
      setCurrentRound(newRound);
      setError('');
    } else {
      setError('Skorlar 0-999 arası tam sayı olmalıdır');
    }
  };

  const addRound = () => {
    // Tüm skorların dolu olduğunu kontrol et
    if (currentRound.some(score => score === '')) {
      setError('Lütfen tüm takımların skorlarını girin');
      return;
    }

    // Skorları sayıya çevir
    const roundScores = currentRound.map(score => Number(score));
    
    // Yeni el ekle
    const newScores = [...scores, roundScores];
    setScores(newScores);
    
    // Mevcut el sıfırla
    setCurrentRound(['', '']);
    setError('');
  };

  const undoLastRound = () => {
    if (scores.length > 0) {
      const newScores = scores.slice(0, -1);
      setScores(newScores);
    }
  };

  const calculateTotals = () => {
    return [0, 1].map(teamIndex => 
      scores.reduce((total, round) => total + (round[teamIndex] || 0), 0)
    );
  };

  const totals = calculateTotals();
  const isGameComplete = scores.length >= targetRounds;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="card p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <h2 className="text-xl font-semibold">
            Skor Tablosu - Eşli Mod ({scores.length}/{targetRounds} El)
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

        {/* Takım Bilgileri */}
        <div className="mb-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <h3 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">
              {teams.teamA.name || 'Takım A'}
            </h3>
            <div className="text-sm text-blue-600 dark:text-blue-300">
              {teams.teamA.players.map((player, index) => (
                <div key={index}>{player || `Oyuncu ${index + 1}`}</div>
              ))}
            </div>
          </div>
          <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
            <h3 className="font-semibold text-red-800 dark:text-red-200 mb-2">
              {teams.teamB.name || 'Takım B'}
            </h3>
            <div className="text-sm text-red-600 dark:text-red-300">
              {teams.teamB.players.map((player, index) => (
                <div key={index}>{player || `Oyuncu ${index + 1}`}</div>
              ))}
            </div>
          </div>
        </div>

        {/* Skor Tablosu */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100 dark:bg-gray-700">
                <th className="border border-gray-300 dark:border-gray-600 px-4 py-3 text-sm font-medium">
                  El
                </th>
                <th className="border border-gray-300 dark:border-gray-600 px-4 py-3 text-sm font-medium bg-blue-50 dark:bg-blue-900/20">
                  {teams.teamA.name || 'Takım A'}
                </th>
                <th className="border border-gray-300 dark:border-gray-600 px-4 py-3 text-sm font-medium bg-red-50 dark:bg-red-900/20">
                  {teams.teamB.name || 'Takım B'}
                </th>
                <th className="border border-gray-300 dark:border-gray-600 px-4 py-3 text-sm font-medium">
                  El Toplamı
                </th>
              </tr>
            </thead>
            <tbody>
              {/* Tamamlanan eller */}
              {scores.map((round, roundIndex) => (
                <tr key={roundIndex} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-3 text-center font-medium">
                    {roundIndex + 1}
                  </td>
                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-3 text-center bg-blue-50/50 dark:bg-blue-900/10">
                    {round[0]}
                  </td>
                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-3 text-center bg-red-50/50 dark:bg-red-900/10">
                    {round[1]}
                  </td>
                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-3 text-center font-medium">
                    {round[0] + round[1]}
                  </td>
                </tr>
              ))}

              {/* Mevcut el (henüz tamamlanmamış) */}
              {!isGameComplete && (
                <tr className="bg-yellow-50 dark:bg-yellow-900/20">
                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-3 text-center font-medium">
                    {scores.length + 1}
                  </td>
                  <td className="border border-gray-300 dark:border-gray-600 px-2 py-2 bg-blue-50/50 dark:bg-blue-900/10">
                    <input
                      type="number"
                      value={currentRound[0]}
                      onChange={(e) => handleScoreChange(0, e.target.value)}
                      className="w-full px-3 py-2 text-center border-0 bg-transparent focus:bg-white dark:focus:bg-gray-800 rounded"
                      placeholder="0"
                      min="0"
                      max="999"
                    />
                  </td>
                  <td className="border border-gray-300 dark:border-gray-600 px-2 py-2 bg-red-50/50 dark:bg-red-900/10">
                    <input
                      type="number"
                      value={currentRound[1]}
                      onChange={(e) => handleScoreChange(1, e.target.value)}
                      className="w-full px-3 py-2 text-center border-0 bg-transparent focus:bg-white dark:focus:bg-gray-800 rounded"
                      placeholder="0"
                      min="0"
                      max="999"
                    />
                  </td>
                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-3 text-center">
                    {currentRound.every(score => score !== '') 
                      ? Number(currentRound[0]) + Number(currentRound[1])
                      : '-'
                    }
                  </td>
                </tr>
              )}

              {/* Toplam satırı */}
              <tr className="bg-primary-100 dark:bg-primary-900/30 font-bold">
                <td className="border border-gray-300 dark:border-gray-600 px-4 py-3 text-center">
                  TOPLAM
                </td>
                <td className="border border-gray-300 dark:border-gray-600 px-4 py-3 text-center bg-blue-100 dark:bg-blue-900/30">
                  {totals[0]}
                </td>
                <td className="border border-gray-300 dark:border-gray-600 px-4 py-3 text-center bg-red-100 dark:bg-red-900/30">
                  {totals[1]}
                </td>
                <td className="border border-gray-300 dark:border-gray-600 px-4 py-3 text-center">
                  {totals[0] + totals[1]}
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

        {/* Anlık durum */}
        {scores.length > 0 && (
          <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <h3 className="text-lg font-semibold mb-2">Anlık Durum</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {totals[0]}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {teams.teamA.name || 'Takım A'}
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600 dark:text-red-400">
                  {totals[1]}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {teams.teamB.name || 'Takım B'}
                </div>
              </div>
            </div>
            <div className="text-center mt-2 text-sm text-gray-600 dark:text-gray-400">
              {totals[0] > totals[1] 
                ? `${teams.teamA.name || 'Takım A'} önde (+${totals[0] - totals[1]})`
                : totals[1] > totals[0]
                ? `${teams.teamB.name || 'Takım B'} önde (+${totals[1] - totals[0]})`
                : 'Berabere'
              }
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ScoreTableTeams;