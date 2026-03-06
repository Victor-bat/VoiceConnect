import React, { createContext, useContext, useEffect, useRef, useState } from 'react';

const SpeechContext = createContext();

export const SpeechProvider = ({ children }) => {
  const [speaking, setSpeaking] = useState(false);
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef(null);
  const synth = window.speechSynthesis;
  const [lang, setLang] = useState('en-IN'); // Default to English (India)

  useEffect(() => {
    if ('webkitSpeechRecognition' in window) {
      const recognition = new window.webkitSpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.maxAlternatives = 5; // Try to get more options
      recognition.lang = lang; // Use state lang
      recognitionRef.current = recognition;
    }
  }, [lang]); // Re-init if lang changes

  const updateLang = (newLang) => {
    if (listening) stopListening();
    setLang(newLang);
  };

  const speak = (text) => {
    if (synth.speaking) {
      console.error('speechSynthesis.speaking');
      return;
    }
    if (text !== '') {
      const utterThis = new SpeechSynthesisUtterance(text);
      utterThis.onend = () => setSpeaking(false);
      utterThis.onerror = (event) => console.error('SpeechSynthesisUtterance.onerror', event);
      setSpeaking(true);
      synth.speak(utterThis);
    }
  };

  const startListening = (onResult) => {
    if (!recognitionRef.current) return;
    setListening(true);
    recognitionRef.current.onresult = (event) => {
        let interimTranscript = '';
        let finalTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }
        onResult(finalTranscript, interimTranscript);
    };
    recognitionRef.current.onend = () => setListening(false);
    recognitionRef.current.start();
  };

  const stopListening = () => {
    if (recognitionRef.current) {
        recognitionRef.current.stop();
        setListening(false);
    }
  };

  return (
    <SpeechContext.Provider value={{ speak, speaking, startListening, stopListening, listening, lang, updateLang }}>
      {children}
    </SpeechContext.Provider>
  );
};

export const useSpeech = () => useContext(SpeechContext);
