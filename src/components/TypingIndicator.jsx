import React from 'react';

const TypingIndicator = ({ character }) => {
  return (
    <div className="flex items-start gap-3 mb-6 animate-fade-in" style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem', alignItems: 'flex-start' }}>
      {/* Character Avatar */}
      <img
        src={character.avatar}
        alt={character.name}
        style={{
          width: '36px',
          height: '36px',
          borderRadius: '50%',
          objectFit: 'cover',
          border: '1.5px solid var(--theme-color)',
          boxShadow: '0 0 10px var(--theme-glow)',
          transition: 'var(--theme-transition)',
          flexShrink: 0
        }}
      />
      
      {/* Typing Bubble */}
      <div
        className="glass-panel"
        style={{
          padding: '0.85rem 1.25rem',
          borderRadius: '16px',
          borderTopLeftRadius: '4px',
          display: 'flex',
          alignItems: 'center',
          gap: '5px',
          maxWidth: '80%',
          backgroundColor: 'rgba(255, 255, 255, 0.03)'
        }}
      >
        <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginRight: '4px', fontFamily: 'var(--font-display)', fontWeight: 500 }}>
          {character.name} 正在輸入
        </span>
        <div style={{ display: 'flex', gap: '4px', alignItems: 'center', height: '10px' }}>
          <div style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            backgroundColor: 'var(--theme-color)',
            animation: 'bounceDot 1.4s infinite ease-in-out both',
            animationDelay: '0s'
          }} />
          <div style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            backgroundColor: 'var(--theme-color)',
            animation: 'bounceDot 1.4s infinite ease-in-out both',
            animationDelay: '0.2s'
          }} />
          <div style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            backgroundColor: 'var(--theme-color)',
            animation: 'bounceDot 1.4s infinite ease-in-out both',
            animationDelay: '0.4s'
          }} />
        </div>
      </div>
    </div>
  );
};

export default TypingIndicator;
