import React from 'react';
import { useUser } from '../context/UserContext';
import { LogOut, User, Type, Eye, Volume2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const { user, settings, updateSettings, logout } = useUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  const Toggle = ({ label, checked, onChange }) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #f3f4f6' }}>
      <span style={{ fontSize: '1rem', fontWeight: '500' }}>{label}</span>
      <div 
        onClick={() => onChange(!checked)}
        style={{
          width: '48px', height: '28px', borderRadius: '14px',
          background: checked ? 'var(--accent-color)' : '#e5e7eb',
          position: 'relative', cursor: 'pointer', transition: 'background 0.2s'
        }}
      >
        <div style={{
          width: '24px', height: '24px', borderRadius: '50%', background: 'white',
          position: 'absolute', top: '2px', left: checked ? '22px' : '2px',
          transition: 'left 0.2s', boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }} />
      </div>
    </div>
  );

  return (
    <div className="p-4" style={{ padding: '20px', paddingBottom: '100px' }}>
      <header style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '2rem' }}>Settings</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Customize your experience</p>
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        {/* Profile Card */}
        <section className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '16px', background: 'white' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: '#f3f4f6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <User size={32} color="var(--accent-color)" />
          </div>
          <div>
            <h3 style={{ fontSize: '1.2rem' }}>{user?.name || 'User'}</h3>
            <span style={{ display: 'inline-block', padding: '4px 12px', borderRadius: '12px', background: '#eff6ff', color: 'var(--accent-color)', fontSize: '0.875rem', fontWeight: '600', marginTop: '4px', textTransform: 'capitalize' }}>
              {settings?.userType || 'Standard'} Mode
            </span>
          </div>
        </section>

        {/* Visibility Settings */}
        <section className="glass-card" style={{ background: 'white' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: 'var(--accent-color)' }}>
            <Eye size={20} />
            <h3 style={{ fontSize: '1.1rem' }}>Visibility</h3>
          </div>
          
          <Toggle 
            label="High Contrast" 
            checked={settings.highContrast} 
            onChange={(val) => updateSettings({ highContrast: val })} 
          />
          
          <div style={{ padding: '12px 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ fontWeight: '500' }}>Text Size</span>
              <span style={{ color: 'var(--text-secondary)' }}>{settings.textSize}</span>
            </div>
            <div style={{ display: 'flex', gap: '8px', background: '#f9fafb', padding: '4px', borderRadius: '8px' }}>
              {['small', 'medium', 'large'].map(size => (
                <button
                  key={size}
                  onClick={() => updateSettings({ textSize: size })}
                  style={{
                    flex: 1, padding: '8px', borderRadius: '6px',
                    background: settings.textSize === size ? 'white' : 'transparent',
                    color: settings.textSize === size ? 'var(--accent-color)' : '#6b7280',
                    fontWeight: settings.textSize === size ? '600' : '400',
                    boxShadow: settings.textSize === size ? '0 2px 4px rgba(0,0,0,0.05)' : 'none'
                  }}
                >
                  <Type size={16} style={{ margin: '0 auto' }} />
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Voice Settings */}
        <section className="glass-card" style={{ background: 'white' }}>
           <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: 'var(--accent-color)' }}>
            <Volume2 size={20} />
            <h3 style={{ fontSize: '1.1rem' }}>Voice</h3>
          </div>
          
          <div style={{ padding: '12px 0' }}>
             <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Speed</label>
             <input 
              type="range" 
              min="0.5" max="2" step="0.1" 
              value={settings.voiceSpeed}
              onChange={(e) => updateSettings({ voiceSpeed: parseFloat(e.target.value) })}
              style={{ width: '100%', accentColor: 'var(--accent-color)', height: '8px' }}
            />
          </div>
        </section>

        <button 
          onClick={handleLogout}
          style={{
            width: '100%', padding: '16px', borderRadius: '16px',
            background: '#fee2e2', color: '#dc2626', fontWeight: '700',
            display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px'
          }}
        >
          <LogOut size={20} />
          Sign Out
        </button>
      </div>
    </div>
  );
}
