// Multilingual Voice Input & Text-to-Speech Voice Reader Helper

export const VOICE_LANGUAGES = [
  { code: 'en', bcp47: 'en-IN', label: 'English (India)', native: 'English', keywords: ['english', 'en-in', 'en-us', 'en-gb'] },
  { code: 'kn', bcp47: 'kn-IN', label: 'Kannada (ಕನ್ನಡ)', native: 'ಕನ್ನಡ', keywords: ['kannada', 'kn-in', 'kn'] },
  { code: 'ta', bcp47: 'ta-IN', label: 'Tamil (தமிழ்)', native: 'தமிழ்', keywords: ['tamil', 'ta-in', 'ta'] },
  { code: 'te', bcp47: 'te-IN', label: 'Telugu (తెలుగు)', native: 'తెలుగు', keywords: ['telugu', 'te-in', 'te'] },
  { code: 'ml', bcp47: 'ml-IN', label: 'Malayalam (മലയാളം)', native: 'മലയാളം', keywords: ['malayalam', 'ml-in', 'ml'] },
  { code: 'hi', bcp47: 'hi-IN', label: 'Hindi (हिन्दी)', native: 'हिन्दी', keywords: ['hindi', 'hi-in', 'hi'] }
];

export function getVoiceMeta(langOrBcp) {
  const val = (langOrBcp || 'en').toLowerCase();
  return (
    VOICE_LANGUAGES.find(v => v.code === val || v.bcp47.toLowerCase() === val || val.startsWith(v.code + '-')) ||
    VOICE_LANGUAGES[0]
  );
}

export function getAvailableVoices() {
  if (typeof window === 'undefined' || !window.speechSynthesis) return [];
  return window.speechSynthesis.getVoices() || [];
}

export function findVoiceForLang(langOrBcp) {
  const meta = getVoiceMeta(langOrBcp);
  const voices = getAvailableVoices();
  if (!voices.length) return null;

  const targetBcp = meta.bcp47.toLowerCase();
  const targetShort = meta.code.toLowerCase();

  // 1. Exact BCP-47 match (prefer Google / Microsoft / natural voices)
  const exactMatches = voices.filter(v => (v.lang || '').toLowerCase() === targetBcp);
  if (exactMatches.length > 0) {
    return exactMatches.find(v => /google|microsoft|natural|online/i.test(v.name)) || exactMatches[0];
  }

  // 2. Prefix match (e.g., kn, ta-MY, te, ml, hi)
  const prefixMatches = voices.filter(v => (v.lang || '').toLowerCase().startsWith(targetShort));
  if (prefixMatches.length > 0) {
    return prefixMatches.find(v => /google|microsoft|natural/i.test(v.name)) || prefixMatches[0];
  }

  // 3. Name match (e.g., "Kannada", "Tamil", "Telugu", "Malayalam", "Hindi")
  const nameMatch = voices.find(v =>
    meta.keywords.some(kw => (v.name || '').toLowerCase().includes(kw))
  );
  return nameMatch || null;
}

export function cleanTextForSpeech(text) {
  return (text || '')
    .replace(/\*\*/g, '')
    .replace(/\*/g, '')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/[•→↗]/g, ', ')
    .replace(/\n+/g, '. ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function speakInLanguage(text, langOrBcp, { onStart, onEnd, onError, onVoiceInfo } = {}) {
  if (typeof window === 'undefined' || !window.speechSynthesis) {
    onError?.('Text-to-speech is not supported in this browser.');
    return;
  }

  const synth = window.speechSynthesis;
  synth.cancel();

  const meta = getVoiceMeta(langOrBcp);
  const clean = cleanTextForSpeech(text);
  if (!clean) {
    onEnd?.();
    return;
  }

  const runSpeak = () => {
    const matchedVoice = findVoiceForLang(meta.bcp47);
    onVoiceInfo?.({
      requestedLang: meta.bcp47,
      requestedLabel: meta.label,
      matchedVoiceName: matchedVoice ? `${matchedVoice.name} (${matchedVoice.lang})` : null,
      hasNativeVoice: Boolean(matchedVoice)
    });

    // Split into manageable sentences so Chrome doesn't cut off long speeches
    const chunks = clean.match(/[^.!?।]+[.!?।]?/g) || [clean];
    let idx = 0;

    const speakNext = () => {
      if (idx >= chunks.length) {
        onEnd?.();
        return;
      }
      const part = chunks[idx].trim();
      idx++;
      if (!part) {
        speakNext();
        return;
      }

      const utt = new SpeechSynthesisUtterance(part);
      utt.lang = matchedVoice ? matchedVoice.lang : meta.bcp47;
      if (matchedVoice) {
        utt.voice = matchedVoice;
      }
      utt.rate = 0.96;
      utt.pitch = 1.0;

      if (idx === 1) {
        utt.onstart = () => onStart?.();
      }
      utt.onend = () => speakNext();
      utt.onerror = (ev) => {
        if (ev.error !== 'interrupted' && ev.error !== 'canceled') {
          onError?.(`Speech error: ${ev.error}`);
        }
        onEnd?.();
      };
      synth.speak(utt);
    };

    speakNext();
  };

  // Voices might still be loading on first call
  const voices = synth.getVoices();
  if (voices.length === 0) {
    let handled = false;
    const handler = () => {
      if (handled) return;
      handled = true;
      synth.removeEventListener?.('voiceschanged', handler);
      setTimeout(runSpeak, 60);
    };
    synth.addEventListener?.('voiceschanged', handler);
    setTimeout(handler, 300);
  } else {
    setTimeout(runSpeak, 60);
  }
}

export function stopSpeaking() {
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}
