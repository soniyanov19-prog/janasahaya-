import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icons';
import DisclaimerBanner from '../components/DisclaimerBanner';
import { useLanguage } from '../context/LanguageContext';
import { SCHEMES_DATA } from '../data/schemesData';
import { querySchemesLocal } from '../utils/chatbotEngine';
import { fetchLiveSchemes } from '../utils/schemesStore';
import {
  VOICE_LANGUAGES,
  getVoiceMeta,
  getAvailableVoices,
  findVoiceForLang,
  speakInLanguage,
  stopSpeaking
} from '../utils/voiceHelper';

function renderFormattedText(text) {
  if (!text) return null;
  return text.split('\n').map((line, lineIdx) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    return (
      <div key={lineIdx} style={{ minHeight: line.trim() === '' ? '8px' : 'auto' }}>
        {parts.map((part, pIdx) =>
          part.startsWith('**') && part.endsWith('**') ? (
            <strong key={pIdx}>{part.slice(2, -2)}</strong>
          ) : (
            <React.Fragment key={pIdx}>{part}</React.Fragment>
          )
        )}
      </div>
    );
  });
}

export const ChatbotPage = () => {
  const { lang, setLang } = useLanguage();
  const initialMeta = getVoiceMeta(lang);

  const [voiceLang, setVoiceLang] = useState(initialMeta.bcp47);
  const voiceLangRef = useRef(voiceLang);
  voiceLangRef.current = voiceLang;

  const [messages, setMessages] = useState(() => {
    const welcome = querySchemesLocal('namaste', SCHEMES_DATA, initialMeta.bcp47);
    return [
      {
        id: 1,
        sender: 'bot',
        text: welcome.answer,
        schemes: [],
        suggestions: welcome.suggestions
      }
    ];
  });

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [allSchemes, setAllSchemes] = useState(SCHEMES_DATA);

  // Voice Chat & Voice Reader state
  const [isListening, setIsListening] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [speakingId, setSpeakingId] = useState(null);
  const [voiceError, setVoiceError] = useState('');
  const [voiceInfo, setVoiceInfo] = useState('');
  const [availableVoiceCount, setAvailableVoiceCount] = useState(0);

  const recognitionRef = useRef(null);
  const sentSpeechRef = useRef(false);
  const messagesEndRef = useRef(null);

  const samplePrompts = [
    "What schemes are available for students in Karnataka?",
    "What benefits are available for farmers in Telangana?",
    "Which schemes support women in Tamil Nadu?",
    "What documents are required for Ayushman Bharat?",
    "Tell me about Karunya health insurance in Kerala",
    "What is Thalliki Vandanam in Andhra Pradesh?"
  ];

  // Sync voiceLang when global navbar language changes
  useEffect(() => {
    const meta = getVoiceMeta(lang);
    setVoiceLang(meta.bcp47);
  }, [lang]);

  // Load live schemes (backend or localStorage)
  useEffect(() => {
    fetchLiveSchemes().then(setAllSchemes);
  }, []);

  // Track browser speech voices availability
  useEffect(() => {
    const refreshVoices = () => {
      const voices = getAvailableVoices();
      setAvailableVoiceCount(voices.length);
      const matched = findVoiceForLang(voiceLangRef.current);
      const meta = getVoiceMeta(voiceLangRef.current);
      if (voices.length > 0 && !matched && meta.code !== 'en') {
        setVoiceInfo(`Note: Your browser/OS does not currently have a ${meta.label} speech voice installed, so text will display in ${meta.native} while audio may use default fallback.`);
      } else if (matched) {
        setVoiceInfo(`Active Voice Reader: ${matched.name} (${matched.lang})`);
      } else {
        setVoiceInfo('');
      }
    };

    refreshVoices();
    if (window.speechSynthesis?.addEventListener) {
      window.speechSynthesis.addEventListener('voiceschanged', refreshVoices);
      return () => window.speechSynthesis.removeEventListener('voiceschanged', refreshVoices);
    }
  }, [voiceLang]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  useEffect(() => {
    return () => {
      stopSpeaking();
      if (recognitionRef.current) {
        try { recognitionRef.current.stop(); } catch (e) {}
      }
    };
  }, []);

  const handleLanguageChange = (newBcp) => {
    stopSpeaking();
    setSpeakingId(null);
    setVoiceLang(newBcp);
    const meta = getVoiceMeta(newBcp);
    if (['en', 'kn', 'ta', 'te', 'ml'].includes(meta.code)) {
      setLang(meta.code);
    }
    const greeting = querySchemesLocal('namaste', allSchemes, newBcp);
    setMessages(prev => [
      ...prev,
      {
        id: Date.now(),
        sender: 'bot',
        text: greeting.answer,
        schemes: [],
        suggestions: greeting.suggestions
      }
    ]);
  };

  const speakText = (text, msgId, overrideLang) => {
    const targetLang = overrideLang || voiceLangRef.current;
    if (speakingId === msgId) {
      stopSpeaking();
      setSpeakingId(null);
      return;
    }

    speakInLanguage(text, targetLang, {
      onStart: () => setSpeakingId(msgId),
      onEnd: () => setSpeakingId(null),
      onError: (errMsg) => {
        setSpeakingId(null);
        setVoiceError(errMsg);
      },
      onVoiceInfo: (info) => {
        if (info.hasNativeVoice) {
          setVoiceInfo(`Speaking in ${info.requestedLabel} using ${info.matchedVoiceName}`);
        } else {
          setVoiceInfo(`No native ${info.requestedLabel} TTS voice found in browser — using fallback voice. Text output is in ${info.requestedLabel}.`);
        }
      }
    });
  };

  const toggleVoiceInput = () => {
    setVoiceError('');
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setVoiceError('Voice recognition is not supported in this browser. Please use Google Chrome or Microsoft Edge.');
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
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event) => {
      let fullTranscript = '';
      for (let i = 0; i < event.results.length; i++) {
        fullTranscript += event.results[i][0].transcript;
      }
      setInput(fullTranscript);

      const lastResult = event.results[event.results.length - 1];
      if (lastResult && lastResult.isFinal && !sentSpeechRef.current && fullTranscript.trim()) {
        sentSpeechRef.current = true;
        setIsListening(false);
        handleSend(fullTranscript.trim(), true);
      }
    };

    recognition.onerror = (event) => {
      setIsListening(false);
      if (event.error === 'not-allowed') {
        setVoiceError('Microphone permission denied. Please allow microphone access in your browser.');
      } else if (event.error === 'no-speech') {
        setVoiceError('No speech detected. Please tap the microphone and speak clearly.');
      } else if (event.error !== 'aborted') {
        setVoiceError(`Voice input error: ${event.error}`);
      }
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    try {
      recognition.start();
    } catch (err) {
      setIsListening(false);
      setVoiceError('Could not start microphone. Please try again.');
    }
  };

  const handleSend = async (queryText, forceSpeak = false) => {
    const q = (queryText !== undefined ? queryText : input).trim();
    if (!q) return;

    const activeLang = voiceLangRef.current;
    const userMsg = { id: Date.now(), sender: 'user', text: q };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    // Always compute fast local match first as safety fallback
    let answerData = null;

    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 3500);
      const res = await fetch('http://localhost:5000/api/chatbot/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: q, lang: activeLang }),
        signal: controller.signal
      });
      clearTimeout(timer);
      const data = await res.json();
      if (data.success && data.answer) {
        answerData = data;
      }
    } catch (e) {
      // Offline or timeout fallback
    }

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
        schemes: answerData.schemes || [],
        officialLink: answerData.officialLink || null,
        suggestions: answerData.suggestions || []
      }
    ]);
    setLoading(false);

    if (autoSpeak || forceSpeak) {
      speakText(answerData.answer, botMsgId, activeLang);
    }
  };

  return (
    <div style={{ paddingBottom: '60px' }}>
      <DisclaimerBanner />

      <div className="container" style={{ marginTop: '20px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#ff9933', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px auto' }}>
              <Icon name="MessageSquare" size={26} color="#0a3d62" />
            </div>
            <h1 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--primary-navy)' }}>
              SahayBot – Multilingual Voice &amp; AI Assistant
            </h1>
            <p style={{ color: '#64748b', fontSize: '0.95rem' }}>
              Intelligent search &amp; voice chat trained on {allSchemes.length}+ verified welfare schemes across South India &amp; Central Government.
            </p>
          </div>

          {/* Voice Controls Bar */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'white', padding: '6px 14px', borderRadius: '99px', border: '1.5px solid #cbd5e1', fontSize: '0.84rem' }}>
              <span style={{ fontWeight: 700, color: '#475569' }}>Voice &amp; Reply Language:</span>
              <select
                value={voiceLang}
                onChange={(e) => handleLanguageChange(e.target.value)}
                aria-label="Voice and Response Language"
                style={{ border: 'none', background: 'transparent', fontWeight: 700, color: 'var(--primary-navy)', outline: 'none', cursor: 'pointer' }}
              >
                {VOICE_LANGUAGES.map(v => (
                  <option key={v.bcp47} value={v.bcp47}>{v.label}</option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => {
                if (autoSpeak) {
                  stopSpeaking();
                  setSpeakingId(null);
                }
                setAutoSpeak(!autoSpeak);
              }}
              className="btn btn-outline btn-sm"
              style={{
                borderRadius: '99px',
                background: autoSpeak ? '#ecfdf5' : 'white',
                borderColor: autoSpeak ? '#10b981' : '#cbd5e1',
                color: autoSpeak ? '#047857' : '#64748b',
                fontSize: '0.82rem'
              }}
            >
              <Icon name={autoSpeak ? 'Volume2' : 'VolumeX'} size={15} />
              <span>{autoSpeak ? 'Auto-Voice Reader: ON' : 'Auto-Voice Reader: OFF'}</span>
            </button>

            {speakingId && (
              <button
                type="button"
                onClick={() => {
                  stopSpeaking();
                  setSpeakingId(null);
                }}
                className="btn btn-sm"
                style={{ borderRadius: '99px', background: '#fee2e2', color: '#dc2626', fontWeight: 700 }}
              >
                <Icon name="VolumeX" size={14} />
                <span>Stop Reading</span>
              </button>
            )}
          </div>

          {voiceInfo && (
            <div style={{ textAlign: 'center', fontSize: '0.78rem', color: '#475569', marginBottom: '12px' }}>
              {voiceInfo} {availableVoiceCount > 0 ? `• ${availableVoiceCount} browser voice(s) available` : ''}
            </div>
          )}

          {voiceError && (
            <div style={{ background: '#fef2f2', border: '1px solid #fecaca', color: '#b91c1c', padding: '8px 14px', borderRadius: '8px', fontSize: '0.84rem', marginBottom: '12px', textAlign: 'center' }}>
              {voiceError}
            </div>
          )}

          {/* Suggested Chips */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '18px' }}>
            {samplePrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(p)}
                className="btn btn-outline btn-sm"
                style={{ background: 'white', fontSize: '0.8rem', borderColor: '#cbd5e1' }}
              >
                {p}
              </button>
            ))}
          </div>

          {/* Main Chat Box */}
          <div
            style={{
              background: 'white',
              borderRadius: '16px',
              border: '1px solid #e2e8f0',
              boxShadow: 'var(--shadow-md)',
              display: 'flex',
              flexDirection: 'column',
              height: '600px',
              overflow: 'hidden'
            }}
          >
            {/* Messages Body */}
            <div style={{ flex: 1, padding: '24px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {messages.map(m => (
                <div
                  key={m.id}
                  className={`chat-bubble ${m.sender === 'user' ? 'chat-bubble-user' : 'chat-bubble-bot'}`}
                  style={{ maxWidth: '84%', padding: '14px 18px', fontSize: '0.95rem' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px' }}>
                    <div style={{ flex: 1, lineHeight: 1.55 }}>{renderFormattedText(m.text)}</div>
                    {m.sender === 'bot' && (
                      <button
                        type="button"
                        onClick={() => speakText(m.text, m.id)}
                        title={speakingId === m.id ? 'Stop speaking' : `Read aloud in ${getVoiceMeta(voiceLang).label}`}
                        style={{
                          background: speakingId === m.id ? '#fee2e2' : '#f1f5f9',
                          color: speakingId === m.id ? '#dc2626' : '#475569',
                          border: 'none',
                          borderRadius: '50%',
                          width: '32px',
                          height: '32px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          flexShrink: 0
                        }}
                      >
                        <Icon name={speakingId === m.id ? 'VolumeX' : 'Volume2'} size={15} />
                      </button>
                    )}
                  </div>

                  {/* Schemes list */}
                  {m.schemes && m.schemes.length > 0 && (
                    <div style={{ marginTop: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {m.schemes.map(s => (
                        <div
                          key={s.id}
                          style={{
                            background: 'white',
                            border: '1px solid #cbd5e1',
                            borderRadius: '10px',
                            padding: '12px 14px',
                            color: '#1e293b'
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                            <div>
                              <div style={{ fontWeight: 800, color: 'var(--primary-navy)', fontSize: '0.95rem' }}>
                                {s.name}
                              </div>
                              {s.nativeName && s.nativeName !== s.name && (
                                <div style={{ fontSize: '0.8rem', color: '#0369a1', fontWeight: 600 }}>
                                  {s.nativeName}
                                </div>
                              )}
                              <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                                {s.state} • {s.category} • {s.department}
                              </div>
                            </div>
                            <span style={{ fontSize: '0.85rem', fontWeight: 800, color: '#16a34a', whiteSpace: 'nowrap' }}>
                              {s.benefits?.amount}
                            </span>
                          </div>

                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px', paddingTop: '8px', borderTop: '1px solid #f1f5f9' }}>
                            <Link to={`/scheme/${s.id}`} style={{ fontSize: '0.82rem', fontWeight: 700, color: '#0284c7' }}>
                              View Checklist &amp; Eligibility →
                            </Link>
                            <a
                              href={s.officialWebsite}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{ fontSize: '0.82rem', fontWeight: 700, color: '#e67e22' }}
                            >
                              Official Portal ↗
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Follow-up suggestions */}
                  {m.suggestions && m.suggestions.length > 0 && (
                    <div style={{ marginTop: '10px', display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {m.suggestions.map((sug, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleSend(sug)}
                          style={{
                            fontSize: '0.75rem',
                            padding: '4px 10px',
                            borderRadius: '99px',
                            border: '1px solid #cbd5e1',
                            background: '#f8fafc',
                            color: 'var(--primary-navy)',
                            cursor: 'pointer',
                            fontWeight: 600
                          }}
                        >
                          {sug}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* External fallback portal */}
                  {m.officialLink && (
                    <div style={{ marginTop: '12px' }}>
                      <a
                        href={m.officialLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary btn-sm"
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

            {/* Input Bar with Voice Button */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              style={{
                display: 'flex',
                gap: '10px',
                padding: '14px 18px',
                borderTop: '1px solid #e2e8f0',
                background: '#f8fafc',
                alignItems: 'center'
              }}
            >
              <button
                type="button"
                onClick={toggleVoiceInput}
                title={isListening ? 'Stop Voice Recording' : `Speak in ${getVoiceMeta(voiceLang).label}`}
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '50%',
                  border: 'none',
                  background: isListening ? '#dc2626' : '#0a3d62',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  flexShrink: 0,
                  boxShadow: isListening ? '0 0 0 6px rgba(220,38,38,0.25)' : 'none',
                  transition: 'all 0.2s ease'
                }}
              >
                <Icon name={isListening ? 'MicOff' : 'Mic'} size={19} />
              </button>

              <input
                type="text"
                placeholder={isListening ? `Listening (${getVoiceMeta(voiceLang).label})... Speak now` : 'Ask or tap Mic for Voice Chat (Karnataka, Kerala, TN, AP, Telangana, Puducherry & Central)...'}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                style={{
                  flex: 1,
                  padding: '12px 18px',
                  borderRadius: '99px',
                  border: `1.5px solid ${isListening ? '#dc2626' : '#cbd5e1'}`,
                  outline: 'none',
                  fontSize: '0.95rem',
                  background: 'white'
                }}
              />
              <button type="submit" className="btn btn-primary" style={{ padding: '10px 22px', borderRadius: '99px' }}>
                <Icon name="ArrowRight" size={18} />
                <span>Send</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatbotPage;
