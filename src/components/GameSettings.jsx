import React from 'react';

const GameSettings = ({ 
  gameMode, 
  setGameMode, 
  targetRounds, 
  setTargetRounds, 
  players, 
  setPlayers, 
  onStartGame 
}) => {
  const handlePlayerChange = (index, value) => {
    const newPlayers = { ...players };
    newPlayers.solo[index] = value;
    setPlayers(newPlayers);
  };

  const handleTeamNameChange = (team, value) => {
    const newPlayers = { ...players };
    newPlayers.teams[team].name = value;
    setPlayers(newPlayers);
  };

  const handleTeamPlayerChange = (team, playerIndex, value) => {
    const newPlayers = { ...players };
    newPlayers.teams[team].players[playerIndex] = value;
    setPlayers(newPlayers);
  };

  const isFormValid = () => {
    if (gameMode === 'solo') {
      return players.solo.every(name => name.trim() !== '');
    } else {
      return (
        players.teams.teamA.name.trim() !== '' &&
        players.teams.teamB.name.trim() !== '' &&
        players.teams.teamA.players.every(name => name.trim() !== '') &&
        players.teams.teamB.players.every(name => name.trim() !== '')
      );
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="card p-6">
        <h2 className="text-xl font-semibold mb-6 text-center">Oyun Ayarları</h2>
        
        {/* Oyun Modu */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-3">Oyun Modu</label>
          <div className="flex flex-col sm:flex-row gap-4">
            <label className="flex items-center">
              <input
                type="radio"
                name="gameMode"
                value="solo"
                checked={gameMode === 'solo'}
                onChange={(e) => setGameMode(e.target.value)}
                className="mr-2 text-primary-500 focus:ring-primary-500"
              />
              <span>👤 Tekli (4 Oyuncu)</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="gameMode"
                value="teams"
                checked={gameMode === 'teams'}
                onChange={(e) => setGameMode(e.target.value)}
                className="mr-2 text-primary-500 focus:ring-primary-500"
              />
              <span>👥 Eşli (2 Takım)</span>
            </label>
          </div>
        </div>

        {/* Hedef El Sayısı */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-3">Hedef El Sayısı</label>
          <select
            value={targetRounds}
            onChange={(e) => setTargetRounds(Number(e.target.value))}
            className="input-field max-w-xs"
          >
            <option value={7}>7 El</option>
            <option value={11}>11 El</option>
            <option value={15}>15 El</option>
          </select>
        </div>

        {/* Oyuncu/Takım İsimleri */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-3">
            {gameMode === 'solo' ? 'Oyuncu İsimleri' : 'Takım ve Oyuncu İsimleri'}
          </label>
          
          {gameMode === 'solo' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {players.solo.map((name, index) => (
                <div key={index}>
                  <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                    Oyuncu {index + 1}
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => handlePlayerChange(index, e.target.value)}
                    placeholder={`Oyuncu ${index + 1}`}
                    className="input-field"
                    maxLength={20}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Takım A */}
              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                    Takım A
                  </label>
                  <input
                    type="text"
                    value={players.teams.teamA.name}
                    onChange={(e) => handleTeamNameChange('teamA', e.target.value)}
                    placeholder="Takım A"
                    className="input-field"
                    maxLength={20}
                  />
                </div>
                {players.teams.teamA.players.map((name, index) => (
                  <div key={index}>
                    <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                      Oyuncu {index + 1}
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => handleTeamPlayerChange('teamA', index, e.target.value)}
                      placeholder={`Oyuncu ${index + 1}`}
                      className="input-field"
                      maxLength={20}
                    />
                  </div>
                ))}
              </div>

              {/* Takım B */}
              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                    Takım B
                  </label>
                  <input
                    type="text"
                    value={players.teams.teamB.name}
                    onChange={(e) => handleTeamNameChange('teamB', e.target.value)}
                    placeholder="Takım B"
                    className="input-field"
                    maxLength={20}
                  />
                </div>
                {players.teams.teamB.players.map((name, index) => (
                  <div key={index}>
                    <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                      Oyuncu {index + 1}
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => handleTeamPlayerChange('teamB', index, e.target.value)}
                      placeholder={`Oyuncu ${index + 1}`}
                      className="input-field"
                      maxLength={20}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Başlat Butonu */}
        <div className="text-center">
          <button
            onClick={onStartGame}
            disabled={!isFormValid()}
            className={`px-8 py-3 rounded-lg font-medium text-lg ${
              isFormValid()
                ? 'btn-primary'
                : 'bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed'
            }`}
          >
            🚀 Oyunu Başlat
          </button>
          {!isFormValid() && (
            <p className="mt-2 text-sm text-red-500">
              Lütfen tüm alanları doldurun
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default GameSettings;