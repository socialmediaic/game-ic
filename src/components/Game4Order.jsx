import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Timer, Star } from 'lucide-react';

export default function Game4Order({ onComplete, score }) {
  const [timeLeft, setTimeLeft] = useState(25);
  const [isCompleted, setIsCompleted] = useState(false);
  const [finalPoints, setFinalPoints] = useState(0);

  const [fishes, setFishes] = useState([
    { id: 1, text: '2 años Bachiller Técnico', caught: false, delay: 0 },
    { id: 2, text: '+1 año Bachiller Profesional', caught: false, delay: 0.5 },
    { id: 3, text: '+1 año Maestría Internacional', caught: false, delay: 1 }
  ]);
  
  const [expectedId, setExpectedId] = useState(1);
  const [message, setMessage] = useState('');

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

  const handleCatch = (id) => {
    if (isCompleted) return;

    if (id === expectedId) {
      setFishes(prev => prev.map(f => f.id === id ? { ...f, caught: true } : f));
      setMessage('¡Pez correcto! 🎣');
      
      if (expectedId === 3) {
        
        const points = 1000 + (timeLeft * 20);
        setFinalPoints(points);
        setTimeout(() => setIsCompleted(true), 1000);
      } else {
        setExpectedId(prev => prev + 1);
        setTimeout(() => setMessage(''), 1500);
      }
    } else {
      // si falla igual pasa pero suma 0
      setMessage('¡Ups, pez incorrecto! ❌');
      setFinalPoints(0);
      setTimeout(() => setIsCompleted(true), 800); // Avanza rápido para no interrumpir el flow
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="game-header">
        <div className="progress-text"><Star size={16}/> Reto 4/4</div>
        <div className="timer-text"><Timer size={16}/> {timeLeft}s</div>
        <div className="score-text"><Trophy size={16}/> {score}</div>
      </div>

      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <h2>La Pecera Continental</h2>
        <p>Pesca las etapas en orden lógico (Técnico → Profesional → Maestría).</p>
        <div style={{ height: '20px', marginTop: '0.5rem', color: 'var(--primary)', fontWeight: 'bold', fontSize: '0.9rem' }}>
          {message}
        </div>
      </div>

      <div className="fishing-container">
        {fishes.map(f => !f.caught && (
          <motion.div
            key={f.id}
            className="fish-bubble"
            onClick={() => handleCatch(f.id)}
            animate={{ 
              x: f.id === 1 ? [0, 400, 100, 500, 0] : f.id === 2 ? [300, 0, 500, 200, 300] : [500, 200, 0, 300, 500], 
              y: f.id === 1 ? [0, 100, 300, 50, 0] : f.id === 2 ? [200, 350, 100, 250, 200] : [50, 200, 50, 350, 50] 
            }}
            transition={{ 
              duration: f.id === 1 ? 15 : f.id === 2 ? 12 : 18, 
              repeat: Infinity, 
              ease: "linear",
              delay: f.delay
            }}
            style={{ top: '10%', left: '10%' }}
            whileHover={{ scale: 1.1 }}
          >
            <span style={{ fontSize: '1.2rem' }}>🐟</span> {f.text}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
