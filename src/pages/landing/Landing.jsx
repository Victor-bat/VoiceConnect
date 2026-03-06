import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="p-4" style={{ 
      height: '100vh', 
      display: 'flex', 
      flexDirection: 'column', 
      justifyContent: 'center', 
      alignItems: 'center',
      textAlign: 'center',
      background: 'var(--bg-color)' // Use variable instead of hardcoded dark
    }}>
      <h1 style={{ 
        fontSize: '2.5rem', 
        marginBottom: '1rem', 
        color: 'var(--accent-color)', // Use solid accent color
        fontWeight: '900'
      }}>
        VoiceConnect
      </h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem', maxWidth: '300px', fontSize: '1.1rem' }}>
        Bridging the silence. A voice for everyone.
      </p>
      
      <button 
        className="glass" // Keeps glass class but it's updated in index.css
        onClick={() => navigate('/auth')}
        style={{
          padding: '16px 48px',
          borderRadius: '32px',
          fontSize: '1.2rem',
          fontWeight: '700',
          color: 'white',
          backgroundColor: 'var(--accent-color)',
          border: 'none',
          boxShadow: '0 10px 25px -5px var(--accent-glow)'
        }}
      >
        Get Started
      </button>
    </div>
  );
}
