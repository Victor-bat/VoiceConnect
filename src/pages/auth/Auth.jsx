import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../../context/UserContext';
import { Phone, Mail, Eye, EyeOff, ArrowRight, Facebook } from 'lucide-react';

export default function Auth() {
  const navigate = useNavigate();
  const { login } = useUser();
  const [method, setMethod] = useState('phone'); // 'phone' or 'email'
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    // Simulate login - Use identifier as name for now
    if (!identifier) return;
    
    login({ 
      name: method === 'phone' ? `User ${identifier.slice(-4)}` : identifier.split('@')[0], 
      id: Date.now() 
    });
    navigate('/onboarding');
  };

  return (
    <div className="p-4" style={{ 
      height: '100vh', 
      display: 'flex', 
      flexDirection: 'column', 
      justifyContent: 'center', 
      alignItems: 'center',
      background: '#f3f4f6' 
    }}>
      
      <div className="glass-card" style={{ 
        width: '100%', 
        maxWidth: '400px', 
        padding: '32px 24px', 
        background: 'white',
        borderRadius: '32px',
        boxShadow: '0 20px 40px rgba(0,0,0,0.05)'
      }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h1 style={{ fontSize: '1.8rem', fontWeight: '800', color: '#111827', marginBottom: '8px' }}>Create Account</h1>
          <p style={{ color: '#6b7280', fontSize: '1rem' }}>Join VoiceConnect today</p>
        </div>

        {/* Toggle Tabs */}
        <div style={{ display: 'flex', gap: '16px', marginBottom: '32px' }}>
          <button
            onClick={() => setMethod('phone')}
            style={{
              flex: 1,
              padding: '12px',
              borderRadius: '16px',
              border: 'none',
              background: method === 'phone' ? '#2563eb' : '#f3f4f6',
              color: method === 'phone' ? 'white' : '#4b5563',
              fontWeight: '600',
              display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px',
              transition: 'all 0.2s'
            }}
          >
            <Phone size={20} />
            Phone
          </button>
          <button
            onClick={() => setMethod('email')}
            style={{
              flex: 1,
              padding: '12px',
              borderRadius: '16px',
              border: 'none',
              background: method === 'email' ? '#2563eb' : '#f3f4f6',
              color: method === 'email' ? 'white' : '#4b5563',
              fontWeight: '600',
              display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px',
              transition: 'all 0.2s'
            }}
          >
            <Mail size={20} />
            Email
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div>
            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '600', color: '#1f2937', marginBottom: '8px' }}>
              {method === 'phone' ? 'Phone Number' : 'Email Address'}
            </label>
            <input
              type={method === 'phone' ? 'tel' : 'email'}
              placeholder={method === 'phone' ? "+1 234 567 8900" : "you@example.com"}
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              style={{
                width: '100%',
                padding: '16px',
                borderRadius: '16px',
                border: '1px solid #e5e7eb',
                fontSize: '1rem',
                outline: 'none',
                background: '#fff'
              }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '600', color: '#1f2937', marginBottom: '8px' }}>
              Password
            </label>
            <div style={{ position: 'relative' }}>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  width: '100%',
                  padding: '16px',
                  paddingRight: '48px',
                  borderRadius: '16px',
                  border: '1px solid #e5e7eb',
                  fontSize: '1rem',
                  outline: 'none',
                  background: '#fff'
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '16px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  color: '#9ca3af'
                }}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <button 
            type="submit"
            style={{
              width: '100%',
              padding: '16px',
              borderRadius: '16px',
              background: '#2563eb',
              color: 'white',
              fontSize: '1rem',
              fontWeight: '700',
              border: 'none',
              marginTop: '12px',
              display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px',
              boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)'
            }}
          >
            Continue
            <ArrowRight size={20} />
          </button>

        </form>

        {/* Social / Divider */}
        <div style={{ margin: '32px 0', display: 'flex', alignItems: 'center', gap: '16px', color: '#9ca3af', fontSize: '0.9rem' }}>
          <div style={{ flex: 1, height: '1px', background: '#e5e7eb' }}></div>
          <span>Or continue with</span>
          <div style={{ flex: 1, height: '1px', background: '#e5e7eb' }}></div>
        </div>

        <button 
          style={{
            width: '100%',
            padding: '16px',
            borderRadius: '16px',
            background: '#1877F2',
            color: 'white',
            fontSize: '1rem',
            fontWeight: '700',
            border: 'none',
            display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '12px'
          }}
        >
          <Facebook size={20} fill="white" />
          Facebook
        </button>

        {/* Footer */}
        <div style={{ marginTop: '32px', textAlign: 'center', fontSize: '0.9rem', color: '#6b7280' }}>
          Already have an account? <button style={{ color: '#2563eb', fontWeight: '700', background: 'none' }}>Login</button>
        </div>

      </div>
    </div>
  );
}
