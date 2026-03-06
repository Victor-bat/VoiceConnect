import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useSpeech } from '../context/SpeechContext';
import { Mic, MicOff, Volume2, Send, X, MessageSquare, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Voice() {
  const { speak, startListening, stopListening, listening, lang, updateLang, interimText } = useSpeech();
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState([]);
  const [showQuickPhrases, setShowQuickPhrases] = useState(false);
  const navigate = useNavigate();
  const messagesEndRef = useRef(null);

  const quickPhrases = [
    "Hello!", "Thank you.", "Yes.", "No.",
    "Please wait.", "I am using a voice assistant.",
    "Can you repeat that?", "Goodbye."
  ];

  const scrollToBottom = useCallback((isInterim = false) => {
    messagesEndRef.current?.scrollIntoView({ behavior: isInterim ? "auto" : "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom(!!interimText);
  }, [messages, interimText, scrollToBottom]);

  const stopListeningRef = useRef(stopListening);
  useEffect(() => {
    stopListeningRef.current = stopListening;
  }, [stopListening]);

  useEffect(() => {
    return () => stopListeningRef.current();
  }, []);

  const handleSpeechResult = useCallback((final) => {
    if (final) {
      setMessages(prev => [...prev, { text: final, sender: 'other' }]);
    }
  }, []);

  const toggleListening = () => {
    if (listening) {
      stopListening();
    } else {
      startListening(handleSpeechResult);
    }
  };

  const handleSpeak = (text = inputText) => {
    if (!text.trim()) return;
    speak(text);
    setMessages(prev => [...prev, { text: text, sender: 'me' }]);
    setInputText('');
    setShowQuickPhrases(false);
  };

  return (
    <div style={{ height: 'calc(100vh - 64px)', display: 'flex', flexDirection: 'column', background: '#f9fafb' }}>
      {/* Header */}
      <div style={{ padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'white', borderBottom: '1px solid #e5e7eb' }}>
        <button onClick={() => navigate(-1)} style={{ padding: '8px' }}><X color="#374151" /></button>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <span style={{ fontWeight: '800', fontSize: '1.2rem', color: listening ? '#16a34a' : '#1f2937' }}>
            {listening ? 'LISTENING...' : 'CALL ACTIVE'}
          </span>
          <select
            value={lang}
            onChange={(e) => updateLang(e.target.value)}
            style={{ fontSize: '0.8rem', padding: '2px 8px', borderRadius: '12px', border: '1px solid #e5e7eb', marginTop: '4px', background: '#f9fafb' }}
          >
            <option value="en-IN">English (India) / Tanglish</option>
            <option value="en-US">English (US)</option>
            <option value="ta-IN">Tamil (India)</option>
            <option value="ta-SG">Tamil (Singapore)</option>
            <option value="hi-IN">Hindi</option>
          </select>
        </div>

        <Volume2 color="#374151" />
      </div>

      {/* Conversation Area */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {messages.length === 0 && (
          <div style={{ textAlign: 'center', marginTop: '40px', color: '#9ca3af' }}>
            <p>Start speaking or typing to connect.</p>
          </div>
        )}
        {messages.map((msg, idx) => (
          <div key={idx} style={{
            alignSelf: msg.sender === 'me' ? 'flex-end' : 'flex-start',
            maxWidth: '85%',
            padding: '16px 20px',
            borderRadius: '20px',
            background: msg.sender === 'me' ? 'var(--accent-color)' : 'white',
            color: msg.sender === 'me' ? 'white' : '#1f2937',
            boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
            border: msg.sender === 'other' ? '1px solid #e5e7eb' : 'none',
            fontSize: '1.2rem',
            lineHeight: '1.4'
          }}>
            <p style={{ fontWeight: '500' }}>{msg.text}</p>
          </div>
        ))}

        {/* Live Transcript Bubble */}
        {listening && interimText && (
          <div style={{
            alignSelf: 'flex-start',
            maxWidth: '85%',
            padding: '16px 20px',
            borderRadius: '20px',
            background: 'white',
            color: '#1f2937',
            border: '1px solid #3b82f6',
            boxShadow: '0 4px 12px rgba(59, 130, 246, 0.1)',
            fontSize: '1.2rem',
            lineHeight: '1.4',
            position: 'relative',
            opacity: 0.9
          }}>
            <p style={{ fontWeight: '500' }}>
              {interimText}
              <span className="dot-pulse" style={{ display: 'inline-block', marginLeft: '4px' }}>|</span>
            </p>
          </div>
        )}
        <div ref={messagesEndRef} style={{ height: '1px' }} />
      </div>

      {/* Quick Phrases Drawer */}
      {showQuickPhrases && (
        <div className="animate-fade-in" style={{ padding: '12px', background: 'white', borderTop: '1px solid #e5e7eb', display: 'flex', gap: '8px', overflowX: 'auto' }}>
          {quickPhrases.map((phrase, idx) => (
            <button
              key={idx}
              onClick={() => handleSpeak(phrase)}
              style={{
                whiteSpace: 'nowrap',
                padding: '8px 16px',
                borderRadius: '20px',
                background: '#eff6ff',
                color: 'var(--accent-color)',
                fontWeight: '600',
                border: '1px solid #dbeafe'
              }}
            >
              {phrase}
            </button>
          ))}
        </div>
      )}

      {/* Controls Area */}
      <div style={{ padding: '16px', background: 'white', borderTop: '1px solid #e5e7eb' }}>

        {/* Main Controls Row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button
            onClick={() => setShowQuickPhrases(!showQuickPhrases)}
            style={{ padding: '12px', borderRadius: '50%', background: '#f3f4f6', border: '1px solid #e5e7eb' }}
          >
            <Plus size={24} color="#4b5563" />
          </button>

          <div style={{ flex: 1, position: 'relative' }}>
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Type here..."
              style={{
                width: '100%',
                padding: '14px 16px',
                borderRadius: '24px',
                border: '2px solid #e5e7eb',
                fontSize: '1.1rem',
                outline: 'none',
                color: '#1f2937',
                background: '#f9fafb'
              }}
              onKeyDown={(e) => e.key === 'Enter' && handleSpeak()}
            />
          </div>

          <button
            onClick={() => handleSpeak()}
            style={{
              width: '56px', height: '56px', borderRadius: '50%',
              background: 'var(--accent-color)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 6px rgba(79, 70, 229, 0.2)'
            }}
          >
            <Send size={24} color="white" />
          </button>
        </div>

        {/* Large Listen Button for Deaf Users */}
        <button
          onClick={toggleListening}
          style={{
            width: '100%',
            marginTop: '16px',
            padding: '16px',
            borderRadius: '16px',
            background: listening ? '#fee2e2' : '#f0fdf4',
            border: listening ? '2px solid #ef4444' : '2px solid #22c55e',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            transition: 'all 0.2s'
          }}
        >
          {listening ? <MicOff size={28} color="#ef4444" /> : <Mic size={28} color="#16a34a" />}
          <span style={{ fontSize: '1.2rem', fontWeight: '700', color: listening ? '#ef4444' : '#16a34a' }}>
            {listening ? 'STOP LISTENING' : 'START LISTENING'}
          </span>
        </button>

      </div>
    </div>
  );
}
