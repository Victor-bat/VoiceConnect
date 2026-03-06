import React, { createContext, useContext, useEffect, useRef, useState, useCallback } from 'react';

const SpeechContext = createContext();

export const SpeechProvider = ({ children }) => {
  const [speaking, setSpeaking] = useState(false);
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef(null);
  const synth = window.speechSynthesis;
  const [lang, setLang] = useState('en-IN'); // Default to English (India)

  const [interimText, setInterimText] = useState('');
  const isListeningRef = useRef(false);
  const currentOnResult = useRef(null);
  const unmountingRef = useRef(false);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      console.warn("❌ CRITICAL: SpeechRecognition API not supported. Use Chrome or Edge.");
      return;
    }

    // Permission Reminder for different ports (like 5173 vs 3000)
    console.info("ℹ️ INFO: If Microphone fails, click the Lock icon next to the URL and set Microphone to 'Allow'.");

    // Safety: Cleanup any old instances before starting new ones (crucial for HMR/Strict Mode)
    if (recognitionRef.current) {
      try { recognitionRef.current.abort(); } catch (e) { }
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    // Lower latency hint: use a simpler language if possible, but keep user preference
    recognition.lang = lang;

    recognition.onstart = () => {
      console.log("🟢 ENGINE ACTIVE (lang:", lang, ")");
      setListening(true);
      setInterimText('Listening...'); // Immediate UI feedback
    };

    recognition.onresult = (event) => {
      let finalTranscript = '';
      let currentInterim = '';

      // Most robust way to capture ALL real-time fragments
      for (let i = 0; i < event.results.length; ++i) {
        const result = event.results[i];
        if (result.isFinal) {
          finalTranscript += result[0].transcript;
        } else {
          currentInterim += result[0].transcript;
        }
      }

      // Update UI immediately with ANY detected sound fragments
      setInterimText(currentInterim || (finalTranscript ? '' : 'Listening...'));

      if (finalTranscript.trim()) {
        console.log("📝 WORD DETECTED:", finalTranscript);
        if (currentOnResult.current) {
          currentOnResult.current(finalTranscript.trim());
        }
      }
    };

    recognition.onerror = (event) => {
      console.error("🔴 ENGINE ERROR:", event.error);
      if (event.error === 'not-allowed') {
        setInterimText('Microphone blocked. Enable it in browser settings.');
      } else if (event.error === 'no-speech') {
        // Just clear interim if it timed out due to silence
        setInterimText('Listening...');
      } else {
        setInterimText(`Error: ${event.error}`);
      }

      if (['not-allowed', 'service-not-allowed', 'audio-capture'].includes(event.error)) {
        isListeningRef.current = false;
        setListening(false);
      }
    };

    recognition.onend = () => {
      if (unmountingRef.current) return;
      console.log("⚪ ENGINE IDLE. Intent:", isListeningRef.current);

      if (isListeningRef.current) {
        try {
          recognition.start();
        } catch (e) { }
      } else {
        setListening(false);
        setInterimText('');
      }
    };

    recognitionRef.current = recognition;

    if (isListeningRef.current) {
      try { recognition.start(); } catch (e) { }
    }

    return () => {
      unmountingRef.current = true;
      try {
        recognition.abort();
      } catch (e) { }
    };
  }, [lang]);

  const updateLang = useCallback((newLang) => {
    setLang(newLang);
  }, []);

  const speak = useCallback((text) => {
    if (synth.speaking) {
      synth.cancel();
    }
    if (text !== '') {
      const utterThis = new SpeechSynthesisUtterance(text);
      utterThis.onend = () => setSpeaking(false);
      utterThis.onerror = (event) => console.error('SpeechSynthesisUtterance.onerror', event);
      setSpeaking(true);
      synth.speak(utterThis);
    }
  }, [synth]);

  const startListening = useCallback((onResult) => {
    if (!recognitionRef.current) {
      console.error("Speech Recognition not initialized");
      return;
    }
    console.log("🎤 Mic Activation Requested...");
    currentOnResult.current = onResult;
    isListeningRef.current = true;
    setInterimText('');

    try {
      recognitionRef.current.start();
    } catch (e) {
      console.warn("Engine already running.");
      setListening(true);
    }
  }, []);

  const stopListening = useCallback(() => {
    console.log("🛑 Mic Deactivation Requested...");
    isListeningRef.current = false;
    setListening(false);
    setInterimText('');
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) { }
    }
  }, []);

  return (
    <SpeechContext.Provider value={{
      speak, speaking, startListening, stopListening, listening,
      lang, updateLang, interimText
    }}>
      {children}
    </SpeechContext.Provider>
  );
};

export const useSpeech = () => useContext(SpeechContext);
