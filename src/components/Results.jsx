import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Trophy, RefreshCw } from 'lucide-react';

export default function Results({ score, playerName, onRestart }) {
  const [message, setMessage] = useState('');
  const [title, setTitle] = useState('');

  useEffect(() => {
    
    var duration = 5 * 1000;
    var animationEnd = Date.now() + duration;
    var defaults = { startVelocity: 40, spread: 360, ticks: 60, zIndex: 100 };

    var interval = setInterval(function() {
      var timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      var particleCount = 100 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: Math.random(), y: Math.random() - 0.2 } });
    }, 250);

    // texto segun puntaje
    if (score >= 2500) {
      setTitle('Leyenda Continental');
      setMessage(`¡Increíble ${playerName}! Has arrasado con el examen y estás listo para conquistar el mundo.`);
    } else if (score >= 1000) {
      setTitle('Talento en Potencia');
      setMessage(`¡Bien hecho ${playerName}! Tienes un gran conocimiento de todo lo que ofrecemos.`);
    } else {
      setTitle('Futuro Cachimbo');
      setMessage(`No te preocupes ${playerName}. ¡Sigue explorando el kiosko y vuelve a intentarlo!`);
    }

    return () => clearInterval(interval);
  }, [score, playerName]);

  return (
    <div style={{ textAlign: 'center', padding: '1rem 0' }}>
      <motion.div 
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      >
        <Trophy size={60} color="var(--primary)" style={{ margin: '0 auto 1rem' }} />
      </motion.div>
      
      <h1 style={{ fontSize: '1.8rem', marginBottom: '0.2rem' }}>¡Examen Completado!</h1>
      <h2 style={{ fontSize: '3.5rem', color: '#ffffff', margin: '0.5rem 0 1.5rem', fontWeight: 600 }}>
        {score} <span style={{ fontSize: '1.5rem', fontWeight: 400, opacity: 0.8 }}>pts</span>
      </h2>
      
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', borderBottom: '1px solid rgba(255,255,255,0.1)', padding: '1.5rem 0', margin: '1.5rem 0' }}>
        <h3 style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.5)', marginBottom: '0.5rem', fontWeight: 400, textTransform: 'uppercase', letterSpacing: '1px' }}>Rango Obtenido</h3>
        <h4 style={{ fontSize: '1.5rem', margin: '0 0 0.5rem 0', fontWeight: 500, color: 'var(--primary)' }}>{title}</h4>
        <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.8)', margin: 0 }}>{message}</p>
      </div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="glass-button"
        onClick={onRestart}
        style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', margin: '1rem auto 0' }}
      >
        <RefreshCw size={18} /> Volver a jugar
      </motion.button>
    </div>
  );
}
