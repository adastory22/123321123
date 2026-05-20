import React, { useState, useRef, useEffect } from 'react';
import { Send, User } from 'lucide-react';
import TypingIndicator from './TypingIndicator';

const ChatWindow = ({ character, messages, onSendMessage, isTyping }) => {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);
  const chatContainerRef = useRef(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 120) + 'px';
    }
  }, [input]);

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed || isTyping) return;
    onSendMessage(trimmed);
    setInput('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const formatTime = (ts) => {
    const d = new Date(ts);
    return d.toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div
      className="glass-panel"
      style={{
        flex: 1,
        borderRadius: '20px',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        minWidth: 0,
      }}
    >
      {/* ===== Header Bar ===== */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.85rem',
        padding: '1rem 1.25rem',
        borderBottom: '1px solid var(--border-glass)',
        flexShrink: 0,
      }}>
        <div style={{ position: 'relative', flexShrink: 0 }}>
          <img
            src={character.avatar}
            alt={character.name}
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              objectFit: 'cover',
              border: '2px solid var(--theme-color)',
              boxShadow: '0 0 12px var(--theme-glow)',
              transition: 'var(--theme-transition)',
            }}
          />
          <div style={{
            position: 'absolute',
            bottom: '0',
            right: '0',
            width: '12px',
            height: '12px',
            borderRadius: '50%',
            background: '#22c55e',
            border: '2.5px solid var(--bg-secondary)',
          }} />
        </div>
        <div style={{ overflow: 'hidden' }}>
          <div style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 600,
            fontSize: '1rem',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}>
            {character.name}
          </div>
          <div style={{
            fontSize: '0.72rem',
            color: isTyping ? 'var(--theme-color)' : 'var(--text-muted)',
            fontFamily: 'var(--font-body)',
            fontWeight: isTyping ? 500 : 400,
            transition: 'color 0.3s ease',
          }}>
            {isTyping ? '正在輸入中...' : character.status}
          </div>
        </div>
      </div>

      {/* ===== Messages Area ===== */}
      <div
        ref={chatContainerRef}
        id="chat-messages-area"
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '1.25rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.15rem',
        }}
      >
        {messages.length === 0 && !isTyping && (
          <div className="animate-fade-in" style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            flex: 1,
            gap: '1rem',
            opacity: 0.6,
            textAlign: 'center',
            padding: '2rem',
          }}>
            <img
              src={character.avatar}
              alt={character.name}
              style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                objectFit: 'cover',
                border: '3px solid var(--theme-color)',
                boxShadow: '0 0 30px var(--theme-glow)',
                transition: 'var(--theme-transition)',
              }}
            />
            <p style={{
              fontFamily: 'var(--font-display)',
              fontSize: '0.9rem',
              color: 'var(--text-muted)',
              maxWidth: '300px',
              lineHeight: 1.6,
            }}>
              向 <span style={{ color: 'var(--theme-color)', fontWeight: 600, transition: 'var(--theme-transition)' }}>{character.name}</span> 打個招呼，開始你的冒險吧！
            </p>
          </div>
        )}

        {messages.map((msg, idx) => (
          <div
            key={idx}
            className="animate-message"
            style={{
              display: 'flex',
              justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start',
              alignItems: 'flex-end',
              gap: '0.6rem',
              marginBottom: '0.85rem',
              animationDelay: `${Math.min(idx * 0.03, 0.3)}s`,
            }}
          >
            {/* Bot avatar (left side) */}
            {msg.sender === 'bot' && (
              <img
                src={character.avatar}
                alt={character.name}
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '1.5px solid var(--theme-color)',
                  boxShadow: '0 0 8px var(--theme-glow)',
                  transition: 'var(--theme-transition)',
                  flexShrink: 0,
                }}
              />
            )}

            {/* Message Bubble */}
            <div style={{
              maxWidth: '70%',
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
            }}>
              <div style={{
                padding: '0.75rem 1rem',
                borderRadius: '16px',
                borderTopLeftRadius: msg.sender === 'bot' ? '4px' : '16px',
                borderTopRightRadius: msg.sender === 'user' ? '4px' : '16px',
                background: msg.sender === 'user'
                  ? 'linear-gradient(135deg, var(--theme-gradient-start), var(--theme-gradient-end))'
                  : 'rgba(255, 255, 255, 0.04)',
                border: msg.sender === 'user'
                  ? 'none'
                  : '1px solid var(--border-glass)',
                color: msg.sender === 'user' ? '#fff' : 'var(--text-primary)',
                fontFamily: 'var(--font-body)',
                fontSize: '0.88rem',
                lineHeight: 1.65,
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
                transition: 'var(--theme-transition)',
              }}>
                {msg.text}
              </div>
              <span style={{
                fontSize: '0.65rem',
                color: 'var(--text-muted)',
                paddingLeft: msg.sender === 'bot' ? '0.25rem' : 0,
                paddingRight: msg.sender === 'user' ? '0.25rem' : 0,
                textAlign: msg.sender === 'user' ? 'right' : 'left',
              }}>
                {formatTime(msg.timestamp)}
              </span>
            </div>

            {/* User avatar (right side) */}
            {msg.sender === 'user' && (
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.06)',
                border: '1.5px solid rgba(255,255,255,0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}>
                <User size={16} style={{ color: 'var(--text-secondary)' }} />
              </div>
            )}
          </div>
        ))}

        {/* Typing indicator */}
        {isTyping && <TypingIndicator character={character} />}

        <div ref={messagesEndRef} />
      </div>

      {/* ===== Input Area ===== */}
      <div style={{
        padding: '0.85rem 1.25rem',
        borderTop: '1px solid var(--border-glass)',
        display: 'flex',
        alignItems: 'flex-end',
        gap: '0.75rem',
        flexShrink: 0,
      }}>
        <textarea
          ref={textareaRef}
          id="chat-input"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={`向 ${character.name} 說些什麼...`}
          rows={1}
          style={{
            flex: 1,
            resize: 'none',
            border: '1px solid var(--border-glass)',
            borderRadius: '14px',
            padding: '0.75rem 1rem',
            background: 'rgba(255, 255, 255, 0.03)',
            color: 'var(--text-primary)',
            fontFamily: 'var(--font-body)',
            fontSize: '0.88rem',
            lineHeight: 1.5,
            outline: 'none',
            transition: 'border-color 0.25s ease, box-shadow 0.25s ease',
            maxHeight: '120px',
            overflowY: 'auto',
          }}
          onFocus={e => {
            e.target.style.borderColor = `rgba(var(--theme-color-rgb), 0.4)`;
            e.target.style.boxShadow = `0 0 0 3px rgba(var(--theme-color-rgb), 0.08)`;
          }}
          onBlur={e => {
            e.target.style.borderColor = 'var(--border-glass)';
            e.target.style.boxShadow = 'none';
          }}
        />
        <button
          id="send-btn"
          onClick={handleSend}
          disabled={!input.trim() || isTyping}
          style={{
            width: '44px',
            height: '44px',
            borderRadius: '14px',
            border: 'none',
            cursor: (!input.trim() || isTyping) ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            transition: 'all 0.25s ease',
            background: (!input.trim() || isTyping)
              ? 'rgba(255, 255, 255, 0.04)'
              : 'linear-gradient(135deg, var(--theme-gradient-start), var(--theme-gradient-end))',
            opacity: (!input.trim() || isTyping) ? 0.4 : 1,
            boxShadow: (input.trim() && !isTyping)
              ? '0 0 16px var(--theme-glow)'
              : 'none',
          }}
          onMouseEnter={e => {
            if (input.trim() && !isTyping) {
              e.currentTarget.style.transform = 'scale(0.93)';
            }
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = 'scale(1)';
          }}
        >
          <Send size={18} color="#fff" />
        </button>
      </div>
    </div>
  );
};

export default ChatWindow;
