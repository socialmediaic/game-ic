import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Welcome from './components/Welcome'
import Game1Catch from './components/Game1Catch'
import Game2Drag from './components/Game2Drag'
import Game3Cards from './components/Game3Cards'
import Game4Order from './components/Game4Order'
import Results from './components/Results'

function App() {
  const [gameState, setGameState] = useState('welcome'); 
  const [playerName, setPlayerName] = useState('');
  const [score, setScore] = useState(0);

  const startGame = (name) => {
    setPlayerName(name);
    setScore(0);
    setGameState('game1');
  };

  const handleLevelComplete = (pointsEarned) => {
    setScore(prev => prev + pointsEarned);
    
    
    switch(gameState) {
      case 'game1': setGameState('game2'); break;
      case 'game2': setGameState('game3'); break;
      case 'game3': setGameState('game4'); break;
      case 'game4': setGameState('results'); break;
      default: break;
    }
  };

  const restartGame = () => {
    setGameState('welcome');
    setPlayerName('');
    setScore(0);
  };

  return (
    <>
      <div className="animated-bg"></div>
      <main className="app-container">
        <AnimatePresence mode="wait">
          {gameState === 'welcome' && (
            <motion.div
              key="welcome"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass-panel"
            >
              <Welcome onStart={startGame} />
            </motion.div>
          )}

          {gameState === 'game1' && (
            <motion.div key="game1" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="glass-panel" style={{flex: 1, display: 'flex', flexDirection: 'column'}}>
              <Game1Catch onComplete={handleLevelComplete} score={score} />
            </motion.div>
          )}

          {gameState === 'game2' && (
            <motion.div key="game2" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="glass-panel" style={{flex: 1, display: 'flex', flexDirection: 'column'}}>
              <Game2Drag onComplete={handleLevelComplete} score={score} />
            </motion.div>
          )}

          {gameState === 'game3' && (
            <motion.div key="game3" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="glass-panel" style={{flex: 1, display: 'flex', flexDirection: 'column'}}>
              <Game3Cards onComplete={handleLevelComplete} score={score} />
            </motion.div>
          )}

          {gameState === 'game4' && (
            <motion.div key="game4" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="glass-panel" style={{flex: 1, display: 'flex', flexDirection: 'column'}}>
              <Game4Order onComplete={handleLevelComplete} score={score} />
            </motion.div>
          )}

          {gameState === 'results' && (
            <motion.div key="results" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="glass-panel">
              <Results score={score} playerName={playerName} onRestart={restartGame} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </>
  )
}

export default App
