import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icons';
import { useLanguage } from '../context/LanguageContext';
import { SCHEMES_DATA } from '../data/schemesData';
import { querySchemesLocal } from '../utils/chatbotEngine';
import { fetchLiveSchemes } from '../utils/schemesStore';
import {
  VOICE_LANGUAGES,
  getVoiceMeta,
  speakInLanguage,
  stopSpeaking
} from '../utils/voiceHelper';

function renderBoldText(text) {
  if (!text) return null;
  return text.split('\n').map((line, i) => (
    <div key={i}>
      {line.split(/(\*\*[^*]+\*\*)/g).map((part, j) =>
        part.startsWith('**') && part.endsWith('**') ? (
          <strong key={j}>{part.slice(2, -2)}</strong>
        ) : (
          <React.Fragment key={j}>{part}</React.Fragment>
        )
      )}
    </div>
  ));
}

export const ChatbotWidget = () => {
  const { lang, setLang } = useLanguage();
  const [voiceLang, setVoiceLang] = useState(() => getVoiceMeta(lang).bcp47);
  const voiceLangRef = useRef(voiceLang);
  voiceLangRef.current = voiceLang;

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(() => {
    const welcome = querySchemesLocal('namaste', SCHEMES_DATA, getVoiceMeta(lang).bcp47);
    return [{ id: 1, sender: 'bot', text: welcome.answer, schemes: [] }];
  });
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [allSchemes, setAllSchemes] = useState(SCHEMES_DATA);
  const [isListening, setIsListening] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [speakingId, setSpeakingId] = useState(null);
  const recognitionRef = useRef(null);
  const sentSpeechRef = useRef(false);
  const messagesEndRef = useRef(null);

  const suggestedQuestions = [
    "Student schemes in Karnataka?",
    "Farmer benefits in Telangana?",
    "Women welfare in Tamil Nadu?",
    "Ayushman Bharat documents?"
  ];

  useEffect(() => {
    setVoiceLang(getVoiceMeta(lang).bcp47);
  }, [lang]);

  useEffect(() => {
    fetchLiveSchemes().then(setAllSchemes);
  }, []);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const speak = (text, msgId, overrideLang) => {
    if (speakingId === msgId) {
      stopSpeaking();
      setSpeakingId(null);
      return;
    }
    speakInLanguage(text, overrideLang || voiceLangRef.current, {
      onStart: () => setSpeakingId(msgId),
      onEnd: () => setSpeakingId(null),
      onError: () => setSpeakingId(null)
    });
  };

  const toggleVoice = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Voice input requires Chrome or Edge browser.');
      return;
    }
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }
    stopSpeaking();
    setSpeakingId(null);
    sentSpeechRef.current = false;

    const recognition = new SpeechRecognition();
    recognition.lang = voiceLangRef.current;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    recognition.onstart = () => setIsListening(true);
    recognition.onresult = (e) => {
      let full = '';
      for (let i = 0; i < e.results.length; i++) full += e.results[i][0].transcript;
      setInput(full);
      const last = e.results[e.results.length - 1];
      if (last && last.isFinal && !sentSpeechRef.current && full.trim()) {
        sentSpeechRef.current = true;
        setIsListening(false);
        handleSend(full.trim(), true);
      }
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    recognitionRef.current = recognition;
    recognition.start();
  };

  const handleSend = async (queryText, forceSpeak = false) => {
    const q = (queryText !== undefined ? queryText : input).trim();
    if (!q) return;

    const activeLang = voiceLangRef.current;
    const userMsg = { id: Date.now(), sender: 'user', text: q };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    let answerData = null;
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 3000);
      const res = await fetch('http://localhost:5000/api/chatbot/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: q, lang: activeLang }),
        signal: controller.signal
      });
      clearTimeout(timer);
      const data = await res.json();
      if (data.success && data.answer) answerData = data;
    } catch (e) {}

    if (!answerData) {
      answerData = querySchemesLocal(q, allSchemes, activeLang);
    }

    const botMsgId = Date.now() + 1;
    setMessages(prev => [
      ...prev,
      {
        id: botMsgId,
        sender: 'bot',
        text: answerData.answer,
        schemes: (answerData.schemes || []).slice(0, 3),
        officialLink: answerData.officialLink || null,
        suggestions: answerData.suggestions || []
      }
    ]);
    setLoading(false);

    if (autoSpeak || forceSpeak) {
      speak(answerData.answer, botMsgId, activeLang);
    }
  };

  return (
    <div className="no-print">
      {/* Floating Action Button */}
      {!isOpen && (
        <button
          className="chat-fab"
          onClick={() => setIsOpen(true)}
          title="Open JanaSahay AI & Voice Chatbot"
          aria-label="Open Chatbot"
        >
          <Icon name="MessageSquare" size={26} color="white" />
          <span
            style={{
              position: 'absolute',
              top: '4px',
              right: '4px',
              width: '12px',
              height: '12px',
              backgroundColor: '#ff9933',
              borderRadius: '50%',
              border: '2px solid white'
            }}
          />
        </button>
      )}

      {/* Chat Drawer Window */}
      {isOpen && (
        <div className="chat-drawer">
          {/* Header */}
          <div className="chat-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#ff9933', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name="Sparkles" size={16} color="#0a3d62" />
              </div>
              <div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 700, margin: 0 }}>SahayBot AI &amp; Voice</h4>
                <div style={{ fontSize: '0.72rem', color: '#93c5fd' }}>South India &amp; Central ({allSchemes.length}+)</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <select
                value={voiceLang}
                onChange={(e) => {
                  const next = e.target.value;
                  stopSpeaking();
                  setSpeakingId(null);
                  setVoiceLang(next);
                  const m = getVoiceMeta(next);
                  if (['en', 'kn', 'ta', 'te', 'ml'].includes(m.code)) setLang(m.code);
                }}
                aria-label="Widget Voice Language"
                style={{
                  background: 'rgba(255,255,255,0.15)',
                  color: 'white',
                  border: '1px solid rgba(255,255,255,0.3)',
                  borderRadius: '6px',
                  fontSize: '0.72rem',
                  padding: '2px 4px',
                  outline: 'none'
                }}
              >
                {VOICE_LANGUAGES.map(v => (
                  <option key={v.bcp47} value={v.bcp47} style={{ color: '#0f172a' }}>
                    {v.native}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => {
                  if (autoSpeak) {
                    stopSpeaking();
                    setSpeakingId(null);
                  }
                  setAutoSpeak(!autoSpeak);
                }}
                title={autoSpeak ? 'Mute voice replies' : 'Enable voice replies'}
                style={{ color: autoSpeak ? '#86efac' : 'white', padding: '4px' }}
              >
                <Icon name={autoSpeak ? 'Volume2' : 'VolumeX'} size={17} />
              </button>
              <button onClick={() => setIsOpen(false)} style={{ color: 'white', padding: '4px' }}>
                <Icon name="X" size={20} />
              </button>
            </div>
          </div>

          {/* Messages body */}
          <div className="chat-messages">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`chat-bubble ${m.sender === 'user' ? 'chat-bubble-user' : 'chat-bubble-bot'}`}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '6px' }}>
                  <div style={{ flex: 1 }}>{renderBoldText(m.text)}</div>
                  {m.sender === 'bot' && (
                    <button
                      type="button"
                      onClick={() => speak(m.text, m.id)}
                      title="Listen in selected language"
                      style={{ background: 'transparent', border: 'none', color: speakingId === m.id ? '#dc2626' : '#475569', cursor: 'pointer', padding: '2px' }}
                    >
                      <Icon name={speakingId === m.id ? 'VolumeX' : 'Volume2'} size={14} />
                    </button>
                  )}
                </div>

                {/* Scheme Cards snippet */}
                {m.schemes && m.schemes.length > 0 && (
                  <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {m.schemes.map(s => (
                      <div
                        key={s.id}
                        style={{
                          background: 'white',
                          border: '1px solid #cbd5e1',
                          borderRadius: '8px',
                          padding: '8px 10px',
                          color: '#1e293b'
                        }}
                      >
                        <div style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--primary-navy)' }}>
                          {s.name} ({s.state})
                        </div>
                        <div style={{ fontSize: '0.78rem', color: '#16a34a', fontWeight: 600 }}>
                          {s.benefits?.amount}
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '6px' }}>
                          <Link
                            to={`/scheme/${s.id}`}
                            onClick={() => setIsOpen(false)}
                            style={{ fontSize: '0.75rem', color: '#0284c7', fontWeight: 600 }}
                          >
                            View Details →
                          </Link>
                          <a
                            href={s.officialWebsite}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ fontSize: '0.75rem', color: '#e67e22', fontWeight: 600 }}
                          >
                            Official Site ↗
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* External link if fallback */}
                {m.officialLink && (
                  <div style={{ marginTop: '8px' }}>
                    <a
                      href={m.officialLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                      style={{ fontSize: '0.75rem', padding: '4px 8px' }}
                    >
                      Visit Official Portal ↗
                    </a>
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="chat-bubble chat-bubble-bot" style={{ fontStyle: 'italic', color: '#64748b' }}>
                SahayBot is searching South India &amp; Central welfare database...
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions Chips */}
          <div className="chat-suggestions">
            {suggestedQuestions.map((q, idx) => (
              <button
                key={idx}
                className="suggestion-chip"
                onClick={() => handleSend(q)}
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            className="chat-input-bar"
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
          >
            <button
              type="button"
              onClick={toggleVoice}
              title={isListening ? 'Stop recording' : `Speak in ${getVoiceMeta(voiceLang).label}`}
              style={{
                background: isListening ? '#dc2626' : '#f1f5f9',
                color: isListening ? 'white' : '#0a3d62',
                border: 'none',
                borderRadius: '50%',
                width: '34px',
                height: '34px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                flexShrink: 0
              }}
            >
              <Icon name={isListening ? 'MicOff' : 'Mic'} size={16} />
            </button>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={isListening ? 'Listening...' : 'Ask about schemes, eligibility, documents...'}
            />
            <button type="submit" className="btn btn-primary btn-sm" style={{ padding: '8px 12px' }}>
              <Icon name="ArrowRight" size={16} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default ChatbotWidget;
