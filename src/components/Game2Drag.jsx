import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Timer, Star } from 'lucide-react';

export default function Game2Drag({ onComplete, score }) {
  const [timeLeft, setTimeLeft] = useState(20);
  
  const [cards, setCards] = useState([
    { id: 4, text: 'Diseño Gráfico', correctSide: 'left' },
    { id: 3, text: 'Administración', correctSide: 'right' },
    { id: 2, text: 'Contabilidad', correctSide: 'right' },
    { id: 1, text: 'Desarrollo de Sistemas', correctSide: 'left' },
  ]); 
  
  const [isCompleted, setIsCompleted] = useState(false);
  const [finalPoints, setFinalPoints] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);

  useEffect(() => {
    if (isCompleted) {
      onComplete(finalPoints);
    }
  }, [isCompleted, finalPoints, onComplete]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          if (!isCompleted) {
            setFinalPoints(0);
            setIsCompleted(true);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isCompleted]);

  const handleDragEnd = (event, info, card) => {
    const swipeThreshold = 80;
    const isRightSwipe = info.offset.x > swipeThreshold;
    const isLeftSwipe = info.offset.x < -swipeThreshold;

    if (isRightSwipe || isLeftSwipe) {
      const newCards = cards.filter(c => c.id !== card.id);
      setCards(newCards);

      let newCorrect = correctCount;
      const userSide = isRightSwipe ? 'right' : 'left';
      
      if (userSide === card.correctSide) {
        newCorrect += 1;
        setCorrectCount(newCorrect);
      }

      if (newCards.length === 0) {
        const points = (newCorrect * 250) + (timeLeft * 10);
        setFinalPoints(points);
        setIsCompleted(true);
      }
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="game-header">
        <div className="progress-text"><Star size={16}/> Reto 2/4</div>
        <div className="timer-text"><Timer size={16}/> {timeLeft}s</div>
        <div className="score-text"><Trophy size={16}/> {score}</div>
      </div>

      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <h2>Tinder Académico</h2>
        <p>Desliza cada carrera hacia su facultad correspondiente.</p>
        <p style={{ color: 'rgba(255,255,255,0.9)', fontWeight: '400', fontSize: '0.8rem' }}>Izquierda = Tecnología | Derecha = Negocios</p>
      </div>

      <div className="tinder-container">
        <div className="zone-indicator left">TECNOLOGÍA</div>
        <div className="zone-indicator right">NEGOCIOS</div>

        <AnimatePresence>
          {cards.map((card, index) => {
            const isTop = index === cards.length - 1;
            return (
              <motion.div
                key={card.id}
                className="swipe-card"
                drag={isTop ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={1} 
                onDragEnd={(e, info) => handleDragEnd(e, info, card)}
                initial={{ scale: 0.8, y: 50, opacity: 0 }}
                animate={{ scale: 1 - (cards.length - 1 - index) * 0.05, y: (cards.length - 1 - index) * 10, opacity: 1 }}
                exit={{ x: isTop ? (info => info?.offset?.x > 0 ? 1000 : -1000) : 0, opacity: 0, transition: { duration: 0.2 } }}
                whileDrag={{ scale: 1.1, rotate: info => info?.offset?.x ? info.offset.x / 10 : 0 }}
                style={{ zIndex: index }}
              >
                <h3 style={{ fontSize: '1.4rem', fontWeight: 500 }}>{card.text}</h3>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
