import React, { useState, useEffect, useCallback } from 'react';
import { CHARACTERS } from './config/characters';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';

const STORAGE_KEY = 'roleplay-chat-histories';
const ACTIVE_CHAR_KEY = 'roleplay-active-char';

function loadFromStorage(key, defaultValue) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : defaultValue;
  } catch {
    return defaultValue;
  }
}

function App() {
  const [activeCharacterId, setActiveCharacterId] = useState(
    () => loadFromStorage(ACTIVE_CHAR_KEY, CHARACTERS[0].id)
  );
  const [chatHistories, setChatHistories] = useState(
    () => loadFromStorage(STORAGE_KEY, {})
  );
  const [isTyping, setIsTyping] = useState(false);

  const activeCharacter = CHARACTERS.find(c => c.id === activeCharacterId) || CHARACTERS[0];
  const currentMessages = chatHistories[activeCharacterId] || [];

  // Apply theme to <html> element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', activeCharacterId);
  }, [activeCharacterId]);

  // Persist chat histories
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(chatHistories));
    } catch { /* quota exceeded - silently fail */ }
  }, [chatHistories]);

  // Persist active character
  useEffect(() => {
    try {
      localStorage.setItem(ACTIVE_CHAR_KEY, JSON.stringify(activeCharacterId));
    } catch { /* silently fail */ }
  }, [activeCharacterId]);

  // Send greeting when selecting a character with no history
  useEffect(() => {
    const char = CHARACTERS.find(c => c.id === activeCharacterId) || CHARACTERS[0];
    if (!chatHistories[activeCharacterId] || chatHistories[activeCharacterId].length === 0) {
      const timer = setTimeout(() => {
        setIsTyping(true);
        const greetingDelay = 800 + Math.random() * 700;
        const botTimer = setTimeout(() => {
          setChatHistories(prev => ({
            ...prev,
            [activeCharacterId]: [
              {
                sender: 'bot',
                text: char.greeting,
                timestamp: Date.now(),
              }
            ]
          }));
          setIsTyping(false);
        }, greetingDelay);
        return () => clearTimeout(botTimer);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [activeCharacterId]);

  const handleSelectCharacter = useCallback((charId) => {
    if (charId !== activeCharacterId) {
      setIsTyping(false);
      setActiveCharacterId(charId);
    }
  }, [activeCharacterId]);

  const handleSendMessage = useCallback((text) => {
    const userMsg = {
      sender: 'user',
      text,
      timestamp: Date.now(),
    };

    setChatHistories(prev => ({
      ...prev,
      [activeCharacterId]: [...(prev[activeCharacterId] || []), userMsg]
    }));

    // Simulate bot "thinking" and responding
    setIsTyping(true);
    const responseDelay = 800 + Math.min(text.length * 30, 1200) + Math.random() * 500;

    setTimeout(() => {
      const char = CHARACTERS.find(c => c.id === activeCharacterId) || CHARACTERS[0];
      const response = char.getResponse(text);
      const botMsg = {
        sender: 'bot',
        text: response,
        timestamp: Date.now(),
      };

      setChatHistories(prev => ({
        ...prev,
        [activeCharacterId]: [...(prev[activeCharacterId] || []), botMsg]
      }));
      setIsTyping(false);
    }, responseDelay);
  }, [activeCharacterId]);

  const handleClearChat = useCallback(() => {
    setChatHistories(prev => {
      const updated = { ...prev };
      delete updated[activeCharacterId];
      return updated;
    });
    setIsTyping(false);
  }, [activeCharacterId]);

  return (
    <div className="app-container">
      <Sidebar
        characters={CHARACTERS}
        activeCharacterId={activeCharacterId}
        onSelectCharacter={handleSelectCharacter}
        onClearChat={handleClearChat}
      />
      <ChatWindow
        character={activeCharacter}
        messages={currentMessages}
        onSendMessage={handleSendMessage}
        isTyping={isTyping}
      />
    </div>
  );
}

export default App;
