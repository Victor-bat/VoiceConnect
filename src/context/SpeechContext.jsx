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

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    recognition.lang = lang;

    recognition.onstart = () => {
      console.log("Speech engine started");
      setListening(true);
    };

    recognition.onresult = (event) => {
      let finalTranscript = '';
      let currentInterim = '';

      for (let i = event.resultIndex; i < event.results.length; ++i) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcript;
        } else {
          currentInterim += transcript;
        }
      }

      // Update interim immediately in state
      if (currentInterim !== undefined) {
        setInterimText(currentInterim);
      }

      if (finalTranscript) {
        if (currentOnResult.current) {
          currentOnResult.current(finalTranscript);
        }
        setInterimText(''); // Clear once final
      }
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
      if (event.error === 'not-allowed') {
        isListeningRef.current = false;
        setListening(false);
      }
    };

    recognition.onend = () => {
      console.log("Speech engine ended. Intent to listen:", isListeningRef.current);
      if (isListeningRef.current) {
        try {
          recognition.start();
        } catch (e) {
          console.warn("Auto-restart failed:", e);
        }
      } else {
        setListening(false);
      }
    };

    recognitionRef.current = recognition;

    if (isListeningRef.current) {
      try {
        recognition.start();
      } catch (e) { }
    }

    return () => {
      try {
        recognition.stop();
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
    if (!recognitionRef.current) return;
    console.log("startListening called");
    currentOnResult.current = onResult;
    isListeningRef.current = true;
    setInterimText('');

    try {
      recognitionRef.current.start();
    } catch (e) {
      console.warn("Start failed - engine might already be running:", e);
      setListening(true);
    }
  }, []);

  const stopListening = useCallback(() => {
    console.log("stopListening called");
    isListeningRef.current = false;
    setListening(false);
    setInterimText('');
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {
        console.warn("Stop failed:", e);
      }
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
