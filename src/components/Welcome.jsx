import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function Welcome({ onStart }) {
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      onStart(name.trim());
    }
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <h1>¡Demuestra lo que aprendiste!</h1>
      <p style={{ marginBottom: '2rem' }}>
        Completa los 4 retos para demostrar tu conocimiento y acumula puntos. 
        ¡Los más rápidos obtienen mejores puntajes!
      </p>

      <form onSubmit={handleSubmit} style={{ maxWidth: '400px', margin: '0 auto' }}>
        <input 
          type="text" 
          className="glass-input" 
          placeholder="Ingresa tu nombre o apodo" 
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <br />
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="glass-button"
          type="submit"
        >
          Iniciar Reto
        </motion.button>
      </form>
    </div>
  );
}
