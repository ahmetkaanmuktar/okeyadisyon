import React from 'react';

const MilestoneBanner = ({ gameMode, players, totals, targetRounds, onClose }) => {
  const milestoneRound = targetRounds - 1;

  return (
    <div className="mb-6 p-6 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg shadow-lg no-print">
      <div className="flex justify-between items-start mb-4">
        <h2 className="text-2xl font-bold">
          🎯 Ara Toplam - {milestoneRound}. El Bitti!
        </h2>
        <button
          onClick={onClose}
          className="text-white hover:text-gray-200 text-xl font-bold"
          aria-label="Kapat"
        >
          ×
        </button>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {gameMode === 'solo' ? (
          // Tekli mod - 4 oyuncu
          players.map((playerName, index) => (
            <div key={index} className="bg-white/20 rounded-lg p-4 text-center">
              <div className="text-lg font-semibold mb-2">
                {playerName || `Oyuncu ${index + 1}`}
              </div>
              <div className="text-3xl font-bold">
                {totals[index]}
              </div>
              <div className="text-sm opacity-90">puan</div>
            </div>
          ))
        ) : (
          // Eşli mod - 2 takım
          <>
            <div className="bg-white/20 rounded-lg p-4 text-center sm:col-span-1 lg:col-span-2">
              <div className="text-lg font-semibold mb-2">
                {players.teams.teamA.name || 'Takım A'}
              </div>
              <div className="text-sm opacity-90 mb-2">
                {players.teams.teamA.players.join(' & ')}
              </div>
              <div className="text-3xl font-bold">
                {totals[0]}
              </div>
              <div className="text-sm opacity-90">puan</div>
            </div>
            
            <div className="bg-white/20 rounded-lg p-4 text-center sm:col-span-1 lg:col-span-2">
              <div className="text-lg font-semibold mb-2">
                {players.teams.teamB.name || 'Takım B'}
              </div>
              <div className="text-sm opacity-90 mb-2">
                {players.teams.teamB.players.join(' & ')}
              </div>
              <div className="text-3xl font-bold">
                {totals[1]}
              </div>
              <div className="text-sm opacity-90">puan</div>
            </div>
          </>
        )}
      </div>
      
      <div className="mt-4 text-center">
        <p className="text-lg opacity-90">
          Son el için hazır olun! 🚀
        </p>
      </div>
    </div>
  );
};

export default MilestoneBanner;