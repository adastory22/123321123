import React, { useState } from 'react';
import { MessageSquare, Trash2, ChevronDown, Sparkles } from 'lucide-react';

const Sidebar = ({ characters, activeCharacterId, onSelectCharacter, onClearChat }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeChar = characters.find(c => c.id === activeCharacterId);

  return (
    <>
      {/* ===== Mobile Header Bar ===== */}
      <div className="sidebar-mobile-header" style={{
        display: 'none',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0.75rem 1rem',
        borderBottom: '1px solid var(--border-glass)',
        background: 'var(--bg-glass)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        position: 'relative',
        zIndex: 100,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <Sparkles size={18} style={{ color: 'var(--theme-color)' }} />
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1rem' }}>
            {activeChar?.name || '角色扮演'}
          </span>
        </div>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--text-secondary)',
            cursor: 'pointer',
            padding: '4px',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <ChevronDown size={20} style={{
            transform: mobileOpen ? 'rotate(180deg)' : 'rotate(0)',
            transition: 'transform 0.3s ease'
          }} />
        </button>
      </div>

      {/* ===== Sidebar Panel ===== */}
      <aside
        className="glass-panel sidebar-panel"
        style={{
          width: '320px',
          minWidth: '280px',
          borderRadius: '20px',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          transition: 'var(--theme-transition)',
          flexShrink: 0,
        }}
      >
        {/* Logo / Title */}
        <div style={{
          padding: '1.5rem',
          borderBottom: '1px solid var(--border-glass)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.3rem' }}>
            <Sparkles size={22} style={{ color: 'var(--theme-color)', transition: 'var(--theme-transition)' }} />
            <h1 style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '1.35rem',
              letterSpacing: '-0.02em',
            }}>
              <span className="gradient-text">角色扮演</span>聊天室
            </h1>
          </div>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.78rem',
            color: 'var(--text-muted)',
            marginTop: '0.3rem',
          }}>
            選擇你想對話的角色，開始沉浸式冒險。
          </p>
        </div>

        {/* Character List */}
        <div style={{
          flex: 1,
          overflowY: 'auto',
          padding: '0.75rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
        }}>
          {characters.map((char) => {
            const isActive = char.id === activeCharacterId;
            return (
              <button
                key={char.id}
                id={`char-btn-${char.id}`}
                onClick={() => {
                  onSelectCharacter(char.id);
                  setMobileOpen(false);
                }}
                className={isActive ? 'glow-active' : 'glow-hover'}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.85rem',
                  padding: '0.85rem',
                  borderRadius: '14px',
                  border: '1px solid',
                  borderColor: isActive ? 'rgba(var(--theme-color-rgb), 0.4)' : 'var(--border-glass)',
                  background: isActive ? 'var(--theme-accent-soft)' : 'transparent',
                  cursor: 'pointer',
                  width: '100%',
                  textAlign: 'left',
                  color: 'var(--text-primary)',
                  transition: 'all 0.25s ease',
                  position: 'relative',
                }}
              >
                {/* Avatar */}
                <div style={{ position: 'relative', flexShrink: 0 }}>
                  <img
                    src={char.avatar}
                    alt={char.name}
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      border: isActive ? '2px solid var(--theme-color)' : '2px solid rgba(255,255,255,0.08)',
                      transition: 'var(--theme-transition)',
                    }}
                  />
                  {/* Online Dot */}
                  <div style={{
                    position: 'absolute',
                    bottom: '1px',
                    right: '1px',
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    background: isActive ? 'var(--theme-color)' : '#4b5563',
                    border: '2px solid var(--bg-secondary)',
                    transition: 'var(--theme-transition)',
                  }} />
                </div>

                {/* Info */}
                <div style={{ overflow: 'hidden', flex: 1 }}>
                  <div style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 600,
                    fontSize: '0.92rem',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}>
                    {char.name}
                  </div>
                  <div style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.72rem',
                    color: 'var(--text-muted)',
                    marginTop: '2px',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}>
                    {char.title}
                  </div>
                </div>

                {/* Active indicator */}
                {isActive && (
                  <MessageSquare size={15} style={{ color: 'var(--theme-color)', flexShrink: 0, transition: 'var(--theme-transition)' }} />
                )}
              </button>
            );
          })}
        </div>

        {/* Clear Chat Button */}
        <div style={{
          padding: '0.85rem 1rem',
          borderTop: '1px solid var(--border-glass)',
        }}>
          <button
            id="clear-chat-btn"
            onClick={onClearChat}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              width: '100%',
              padding: '0.7rem',
              borderRadius: '12px',
              border: '1px solid rgba(239, 68, 68, 0.15)',
              background: 'rgba(239, 68, 68, 0.06)',
              color: '#f87171',
              cursor: 'pointer',
              fontFamily: 'var(--font-body)',
              fontWeight: 500,
              fontSize: '0.82rem',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(239, 68, 68, 0.14)';
              e.currentTarget.style.borderColor = 'rgba(239, 68, 68, 0.3)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'rgba(239, 68, 68, 0.06)';
              e.currentTarget.style.borderColor = 'rgba(239, 68, 68, 0.15)';
            }}
          >
            <Trash2 size={15} />
            清除當前聊天紀錄
          </button>
        </div>
      </aside>

      {/* ===== Mobile Dropdown Overlay ===== */}
      {mobileOpen && (
        <div
          className="sidebar-mobile-dropdown animate-fade-in"
          style={{
            position: 'fixed',
            top: '52px',
            left: 0,
            right: 0,
            zIndex: 99,
            background: 'var(--bg-secondary)',
            borderBottom: '1px solid var(--border-glass)',
            padding: '0.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.35rem',
            maxHeight: '55vh',
            overflowY: 'auto',
          }}
        >
          {characters.map((char) => {
            const isActive = char.id === activeCharacterId;
            return (
              <button
                key={char.id}
                onClick={() => {
                  onSelectCharacter(char.id);
                  setMobileOpen(false);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.7rem',
                  padding: '0.7rem',
                  borderRadius: '12px',
                  border: '1px solid',
                  borderColor: isActive ? 'rgba(var(--theme-color-rgb), 0.4)' : 'var(--border-glass)',
                  background: isActive ? 'var(--theme-accent-soft)' : 'transparent',
                  cursor: 'pointer',
                  width: '100%',
                  textAlign: 'left',
                  color: 'var(--text-primary)',
                  transition: 'all 0.2s ease',
                }}
              >
                <img src={char.avatar} alt={char.name} style={{
                  width: '38px', height: '38px', borderRadius: '50%', objectFit: 'cover',
                  border: isActive ? '2px solid var(--theme-color)' : '2px solid rgba(255,255,255,0.08)',
                }} />
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.88rem' }}>{char.name}</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{char.title}</div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* ===== Responsive Media Query via inline style tag ===== */}
      <style>{`
        @media (max-width: 768px) {
          .sidebar-mobile-header { display: flex !important; }
          .sidebar-panel { display: none !important; }
        }
      `}</style>
    </>
  );
};

export default Sidebar;
