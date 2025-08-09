import React from 'react';

const Header = ({ darkMode, setDarkMode, onNewGame, onPrint }) => {
  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 no-print">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            🎯 Okey Skor Takip
          </h1>
          
          <div className="flex flex-wrap gap-2">
            <button
              onClick={onNewGame}
              className="btn-secondary text-sm"
            >
              🆕 Yeni Oyun
            </button>
            
            <button
              onClick={onPrint}
              className="btn-secondary text-sm"
            >
              🖨️ Yazdır / PDF
            </button>
            
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="btn-secondary text-sm"
              aria-label={darkMode ? 'Açık moda geç' : 'Karanlık moda geç'}
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;