import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Timer, Star } from 'lucide-react';

export default function Game1Catch({ onComplete, score }) {
  const [timeLeft, setTimeLeft] = useState(20);
  const containerRef = useRef(null);
  
  const [isCompleted, setIsCompleted] = useState(false);
  const [finalPoints, setFinalPoints] = useState(0);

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

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    containerRef.current.style.setProperty('--mouse-x', `${x}px`);
    containerRef.current.style.setProperty('--mouse-y', `${y}px`);
  };

  const handleTouchMove = (e) => {
    if (!containerRef.current || !e.touches[0]) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.touches[0].clientX - rect.left;
    const y = e.touches[0].clientY - rect.top;
    containerRef.current.style.setProperty('--mouse-x', `${x}px`);
    containerRef.current.style.setProperty('--mouse-y', `${y}px`);
  };

  const handleClickItem = (isCorrect) => {
    if (isCompleted) return;
    setIsCompleted(true);
    
    if (isCorrect) {
      const points = 500 + (timeLeft * 20);
      setFinalPoints(points);
    } else {
      // si elige mal igual avanza pero sin sumar
      setFinalPoints(0);
    }
  };

  const bounceTransition = { duration: 8, repeat: Infinity, repeatType: "mirror", ease: "linear" };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="game-header">
        <div className="progress-text"><Star size={20}/> Reto 1/4</div>
        <div className="timer-text"><Timer size={20}/> {timeLeft}s</div>
        <div className="score-text"><Trophy size={20}/> {score}</div>
      </div>

      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <h2>El Escáner de Becas</h2>
        <p>Encuentra la beca dirigida a jóvenes talento con financiamiento integral del Estado.</p>
        <p style={{ color: 'rgba(255,255,255,0.9)', fontWeight: '400', fontSize: '0.9rem' }}>Usa el escáner grande para encontrarlas.</p>
      </div>

      <div 
        className="scanner-wrapper" 
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
      >
        <div className="scanner-content">
          <motion.div
            className="hidden-item"
            onClick={() => handleClickItem(true)}
            animate={{ x: [0, 200, 50, 300, 0], y: [0, 150, 300, 50, 0] }}
            transition={bounceTransition}
            style={{ top: '10%', left: '10%' }}
          >
            Beca 18
          </motion.div>
          <motion.div
            className="hidden-item"
            onClick={() => handleClickItem(false)}
            animate={{ x: [200, 0, 150, 50, 200], y: [150, 300, 50, 200, 150] }}
            transition={{ ...bounceTransition, duration: 9 }}
            style={{ top: '20%', left: '40%' }}
          >
            Beca Talento
          </motion.div>
          <motion.div
            className="hidden-item"
            onClick={() => handleClickItem(false)}
            animate={{ x: [50, 300, 0, 150, 50], y: [300, 50, 200, 0, 300] }}
            transition={{ ...bounceTransition, duration: 7 }}
            style={{ top: '60%', left: '60%' }}
          >
            Excelencia
          </motion.div>
          <motion.div
            className="hidden-item"
            onClick={() => handleClickItem(false)}
            animate={{ x: [100, -100, 50, 0, 100], y: [0, 50, -50, 100, 0] }}
            transition={{ ...bounceTransition, duration: 6 }}
            style={{ top: '70%', left: '20%' }}
          >
            Intercambio
          </motion.div>
        </div>
      </div>
    </div>
  );
}
