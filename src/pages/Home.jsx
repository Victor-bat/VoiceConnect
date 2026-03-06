import React from 'react';
import { Phone, MessageSquare, AlertCircle, Hand, Volume2, History, Settings, HelpingHand, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { useSpeech } from '../context/SpeechContext';

export default function Home() {
  const navigate = useNavigate();
  const { user } = useUser();
  const { speak } = useSpeech();

  React.useEffect(() => {
    if (!user) navigate('/landing');
  }, [user, navigate]);

  const handleSOS = () => {
    speak("Help! This is an emergency. I cannot speak. Please help me.");
    alert("SOS Signal Sent");
  };

  const QuickButton = ({ icon: Icon, label, color, bg, onClick }) => (
    <button 
      onClick={onClick}
      style={{
        flex: 1,
        aspectRatio: '1/1',
        borderRadius: '20px',
        backgroundColor: color,
        border: 'none',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        boxShadow: `0 10px 20px -5px ${color}80`,
        gap: '8px'
      }}
    >
      <Icon size={32} fill="white" color="white" strokeWidth={2} />
      <span style={{ fontSize: '1rem', fontWeight: '700' }}>{label}</span>
    </button>
  );

  const MenuItem = ({ icon: Icon, label, onClick }) => (
    <button 
      onClick={onClick}
      className="glass-card"
      style={{
        width: '100%',
        padding: '16px 20px',
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        background: 'white',
        border: 'none',
        borderRadius: '20px',
        marginBottom: '12px',
        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)'
      }}
    >
      <div style={{ padding: '10px', background: '#f3f4f6', borderRadius: '12px' }}>
        <Icon size={20} color="#374151" />
      </div>
      <span style={{ fontSize: '1rem', fontWeight: '600', color: '#1f2937', flex: 1, textAlign: 'left' }}>{label}</span>
    </button>
  );

  return (
    <div className="p-4" style={{ padding: '24px', paddingBottom: '100px', background: '#f9fafb', minHeight: '100vh' }}>
      
      {/* Header */}
      <header style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ display: 'flex' }}>
                <Hand color="#2563eb" size={28} />
                <Volume2 color="#a855f7" size={28} style={{ marginLeft: '-8px' }} />
            </div>
            <div>
                 <h1 style={{ fontSize: '1.2rem', fontWeight: '800', color: '#111827', lineHeight: 1 }}>VoiceConnect</h1>
                 <p style={{ fontSize: '0.9rem', color: '#6b7280' }}>Welcome back!</p>
            </div>
        </div>
        <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#f3f4f6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <User size={20} color="#374151" />
        </div>
      </header>

      {/* Quick Actions */}
      <section style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#111827', marginBottom: '16px' }}>Quick Actions</h2>
        <div style={{ display: 'flex', gap: '16px' }}>
            <QuickButton icon={Phone} label="Call" color="#10b981" onClick={() => navigate('/voice')} />
            <QuickButton icon={MessageSquare} label="Messages" color="#3b82f6" onClick={() => navigate('/messages')} />
            <QuickButton icon={AlertCircle} label="SOS" color="#ef4444" onClick={handleSOS} />
        </div>
      </section>

      {/* Status Card */}
      <section style={{ marginBottom: '24px' }}>
        <div style={{
            background: 'linear-gradient(135deg, #3b82f6 0%, #a855f7 100%)',
            borderRadius: '24px',
            padding: '24px',
            color: 'white',
            boxShadow: '0 10px 25px -5px rgba(59, 130, 246, 0.5)'
        }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: 'white', marginBottom: '8px' }}>Communication Ready</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.9, marginBottom: '16px', lineHeight: 1.5 }}>
                All features active. Make calls, send messages, and access emergency services.
            </p>
            <div style={{ display: 'flex', gap: '16px', fontSize: '0.85rem', fontWeight: '600' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#4ade80' }}></div>
                    Online
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Volume2 size={14} />
                    Voice Active
                </div>
            </div>
        </div>
      </section>

      {/* Menu List */}
      <section>
        <MenuItem icon={History} label="Call History" onClick={() => {}} />
        <MenuItem icon={MessageSquare} label="Quick Messages" onClick={() => navigate('/messages')} />
        <MenuItem icon={Settings} label="Settings" onClick={() => navigate('/profile')} />
        <MenuItem icon={HelpingHand} label="Help & Support" onClick={() => {}} />
      </section>

    </div>
  );
}
