import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue } from 'framer-motion';
import { Trophy, Timer, Star } from 'lucide-react';

export default function Game3Cards({ onComplete, score }) {
  const [timeLeft, setTimeLeft] = useState(25);
  const containerRef = useRef(null);
  
  const [isCompleted, setIsCompleted] = useState(false);
  const [finalPoints, setFinalPoints] = useState(0);
  const [electrocuted, setElectrocuted] = useState(false);

  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [lineCoords, setLineCoords] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // evento change de motion value
    const unsubX = x.on("change", v => setLineCoords(prev => ({ ...prev, x: v })));
    const unsubY = y.on("change", v => setLineCoords(prev => ({ ...prev, y: v })));
    return () => {
      unsubX();
      unsubY();
    };
  }, [x, y]);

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

  const handleDragEnd = (event, info) => {
    if (!containerRef.current) return;
    if (electrocuted || isCompleted) return;

    const rect = containerRef.current.getBoundingClientRect();
    const plugX = lineCoords.x + rect.width / 2;
    const plugY = lineCoords.y + rect.height / 2;

    const relX = plugX / rect.width;
    const relY = plugY / rect.height;

    // revisamos en cual de los 4 nodos solto el cable (correcto: arriba der - sistemas)
    
    
    
    

    const isTopRight = (relX > 0.6 && relY < 0.4);
    const isTopLeft = (relX < 0.4 && relY < 0.4);
    const isBottomLeft = (relX < 0.4 && relY > 0.6);
    const isBottomRight = (relX > 0.6 && relY > 0.6);

    if (isTopRight) {
      
      const points = 500 + (timeLeft * 20);
      setFinalPoints(points);
      setIsCompleted(true);
    } else if (isTopLeft || isBottomLeft || isBottomRight) {
      // nodo incorrecto
      setElectrocuted(true);
      setFinalPoints(0);
      // pausa corta para que se vea el efecto antes de pasar
      setTimeout(() => setIsCompleted(true), 1000);
    } else {
      // si suelta fuera regresa al origen
      x.set(0);
      y.set(0);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="game-header">
        <div className="progress-text"><Star size={20}/> Reto 3/4</div>
        <div className="timer-text"><Timer size={20}/> {timeLeft}s</div>
        <div className="score-text"><Trophy size={20}/> {score}</div>
      </div>

      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h2>El Circuito</h2>
        <p>¿En qué carrera aprenderás a hacer apps como la que estás usando ahora?</p>
      </div>

      <div className={`circuit-container ${electrocuted ? 'electrocuted' : ''}`} ref={containerRef}>
        <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 1 }}>
          <line 
            x1="50%" y1="50%" 
            x2={`calc(50% + ${lineCoords.x}px)`} y2={`calc(50% + ${lineCoords.y}px)`} 
            stroke={electrocuted ? "var(--primary)" : "rgba(255,255,255,0.8)"} 
            strokeWidth="4" 
            strokeLinecap="round"
          />
        </svg>

        <div className="circuit-node" style={{ top: '10%', left: '10%' }}>Enfermería</div>
        <div className="circuit-node" style={{ top: '10%', right: '10%' }}>Desarrollo de Sistemas</div>
        <div className="circuit-node" style={{ bottom: '10%', left: '10%' }}>Diseño Gráfico</div>
        <div className="circuit-node" style={{ bottom: '10%', right: '10%' }}>Gastronomía</div>

        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
          <div style={{ fontSize: '3rem' }}>{electrocuted ? '💀' : '📱'}</div>
        </div>

        <motion.div
          className="plug"
          drag={!electrocuted}
          dragMomentum={false}
          onDragEnd={handleDragEnd}
          style={{ x, y, top: '50%', left: '50%', marginLeft: '-20px', marginTop: '-20px' }}
        >
          ⚡
        </motion.div>
      </div>
    </div>
  );
}
