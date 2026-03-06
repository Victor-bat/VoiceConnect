import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Play, Trash2, Plus } from 'lucide-react';
import { useSpeech } from '../context/SpeechContext';

export default function Messages() {
  const navigate = useNavigate();
  const { speak } = useSpeech();
  const [phrases, setPhrases] = useState([
    "I need help.", "Where is the restroom?", "Please call a doctor.",
    "I am deaf.", "I cannot speak.", "Thank you.", "Yes.", "No."
  ]);
  const [newPhrase, setNewPhrase] = useState("");

  const addPhrase = () => {
    if (newPhrase.trim()) {
      setPhrases([...phrases, newPhrase]);
      setNewPhrase("");
    }
  };

  const removePhrase = (index) => {
    setPhrases(phrases.filter((_, i) => i !== index));
  };

  return (
    <div className="p-4" style={{ padding: '20px', paddingBottom: '100px' }}>
      <header style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
        <button onClick={() => navigate(-1)} style={{ padding: '8px' }}>
          <ArrowLeft color="#374151" />
        </button>
        <h1 style={{ fontSize: '1.8rem', color: '#1f2937' }}>Quick Phrases</h1>
      </header>

      {/* Add New */}
      <div className="glass-card" style={{ display: 'flex', gap: '8px', padding: '12px', marginBottom: '24px', background: 'white' }}>
        <input
          type="text"
          value={newPhrase}
          onChange={(e) => setNewPhrase(e.target.value)}
          placeholder="Add new phrase..."
          style={{ flex: 1, padding: '8px', border: 'none', outline: 'none', fontSize: '1rem' }}
        />
        <button 
          onClick={addPhrase}
          style={{ background: 'var(--accent-color)', color: 'white', borderRadius: '8px', width: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <Plus size={24} />
        </button>
      </div>

      {/* List */}
      <div style={{ display: 'grid', gap: '12px' }}>
        {phrases.map((phrase, idx) => (
          <div key={idx} className="glass-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', background: 'white' }}>
            <span style={{ fontSize: '1.1rem', fontWeight: '500', color: '#374151' }}>{phrase}</span>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button 
                onClick={() => speak(phrase)}
                style={{ padding: '8px', background: '#eff6ff', borderRadius: '50%' }}
              >
                <Play size={20} color="var(--accent-color)" fill="var(--accent-color)" />
              </button>
              <button 
                onClick={() => removePhrase(idx)}
                style={{ padding: '8px' }}
              >
                <Trash2 size={20} color="#9ca3af" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
