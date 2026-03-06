import React from 'react';
import { useUser } from '../context/UserContext';
import { useNavigate } from 'react-router-dom';
import { LogOut, ChevronLeft } from 'lucide-react';

export default function Settings() {
  const { user, settings, updateSettings, logout } = useUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  return (
    <div className="p-4" style={{ padding: '20px', paddingBottom: '80px' }}>
      <header style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', color: 'white' }}>
          <ChevronLeft size={28} />
        </button>
        <h1>Settings</h1>
      </header>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {/* Profile Section */}
        <section className="glass-card">
          <h3 style={{ marginBottom: '16px', color: 'var(--accent-color)' }}>Profile</h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>Name</span>
            <span style={{ opacity: 0.7 }}>{user?.name}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px' }}>
            <span>Type</span>
            <span style={{ opacity: 0.7, textTransform: 'capitalize' }}>{settings?.userType || 'Not set'}</span>
          </div>
        </section>

        {/* Accessibility Section */}
        <section className="glass-card">
          <h3 style={{ marginBottom: '16px', color: 'var(--accent-color)' }}>Accessibility</h3>
          
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px' }}>Text Size</label>
            <div style={{ display: 'flex', gap: '8px', background: 'rgba(0,0,0,0.2)', padding: '4px', borderRadius: '8px' }}>
              {['small', 'medium', 'large'].map(size => (
                <button
                  key={size}
                  onClick={() => updateSettings({ textSize: size })}
                  style={{
                    flex: 1,
                    padding: '8px',
                    borderRadius: '6px',
                    background: settings.textSize === size ? 'var(--accent-color)' : 'transparent',
                    color: 'white',
                    textTransform: 'capitalize'
                  }}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>High Contrast</span>
            <input 
              type="checkbox" 
              checked={settings.highContrast}
              onChange={(e) => updateSettings({ highContrast: e.target.checked })}
              style={{ width: '20px', height: '20px' }}
            />
          </div>
        </section>

        {/* Voice Settings */}
        <section className="glass-card">
          <h3 style={{ marginBottom: '16px', color: 'var(--accent-color)' }}>Voice</h3>
          <div>
            <label style={{ display: 'block', marginBottom: '8px' }}>Speed ({settings.voiceSpeed}x)</label>
            <input 
              type="range" 
              min="0.5" 
              max="2" 
              step="0.1" 
              value={settings.voiceSpeed}
              onChange={(e) => updateSettings({ voiceSpeed: parseFloat(e.target.value) })}
              style={{ width: '100%', accentColor: 'var(--accent-color)' }}
            />
          </div>
        </section>

        <button 
          onClick={handleLogout}
          className="glass-card"
          style={{ 
            width: '100%', 
            padding: '16px', 
            background: 'rgba(239, 68, 68, 0.1)', 
            borderColor: 'rgba(239, 68, 68, 0.5)',
            color: '#ef4444',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '8px',
            fontWeight: 'bold'
          }}
        >
          <LogOut size={20} />
          Sign Out
        </button>
      </div>
    </div>
  );
}
