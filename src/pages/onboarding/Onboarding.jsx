import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../../context/UserContext';
import { User, Calendar, BookOpen, Ear, MicOff, ArrowRight, EarOff } from 'lucide-react';

export default function Onboarding() {
  const navigate = useNavigate();
  const { updateSettings, user, login } = useUser();
  
  const [firstName, setFirstName] = useState(user?.name?.split(' ')[0] || '');
  const [lastName, setLastName] = useState(user?.name?.split(' ')[1] || '');
  const [dob, setDob] = useState('');
  const [literacy, setLiteracy] = useState('literate'); // literate, non-literate
  const [commStatus, setCommStatus] = useState(''); // deaf, mute, both

  const handleContinue = () => {
    // Save all info
    const fullName = `${firstName} ${lastName}`.trim();
    if (fullName) {
       login({ ...user, name: fullName });
    }
    
    if (commStatus) {
        updateSettings({ userType: commStatus });
        navigate('/'); // Go to Home (Or Step 2 if implemented later)
    } else {
        alert("Please select your communication status.");
    }
  };

  const SelectionButton = ({ selected, onClick, label, icon: Icon }) => (
    <button
      onClick={onClick}
      style={{
        flex: 1,
        padding: '12px',
        borderRadius: '12px',
        border: selected ? '2px solid #2563eb' : '1px solid #e5e7eb',
        background: selected ? '#eff6ff' : 'white',
        color: selected ? '#2563eb' : '#374151',
        fontWeight: '600',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
        transition: 'all 0.2s',
        fontSize: '0.9rem'
      }}
    >
      {Icon && <Icon size={18} />}
      {label}
    </button>
  );

  const CommOption = ({ id, label, icon: Icon, subIcon: SubIcon }) => (
    <button
      onClick={() => setCommStatus(id)}
      style={{
        width: '100%',
        padding: '16px',
        borderRadius: '16px',
        border: commStatus === id ? '2px solid #2563eb' : '1px solid #e5e7eb',
        background: commStatus === id ? '#eff6ff' : 'white',
        color: commStatus === id ? '#2563eb' : '#374151',
        fontWeight: '600',
        display: 'flex', alignItems: 'center', gap: '12px',
        transition: 'all 0.2s',
        textAlign: 'left',
        fontSize: '1rem'
      }}
    >
        <div style={{ display: 'flex', gap: '4px' }}>
            <Icon size={20} />
            {SubIcon && <SubIcon size={20} />}
        </div>
        {label}
    </button>
  );

  return (
    <div className="p-4" style={{ 
      minHeight: '100vh', 
      background: '#f3f4f6', 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'flex-start',
      paddingTop: '40px' 
    }}>
      <div className="glass-card" style={{ 
        width: '100%', 
        maxWidth: '430px', 
        padding: '24px', 
        background: 'white', 
        borderRadius: '32px',
        boxShadow: '0 20px 40px rgba(0,0,0,0.05)'
      }}>
        
        {/* Header */}
        <div style={{ marginBottom: '24px', display: 'flex', gap: '16px', alignItems: 'center' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <User size={24} color="#2563eb" />
            </div>
            <div>
                <h1 style={{ fontSize: '1.4rem', fontWeight: '800', color: '#111827' }}>Personal Information</h1>
                <p style={{ color: '#6b7280', fontSize: '0.9rem' }}>Step 1 of 2</p>
            </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            
            {/* Name Fields */}
            <div style={{ display: 'flex', gap: '16px' }}>
                <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: '#1f2937', marginBottom: '8px' }}>First Name</label>
                    <input 
                        type="text" placeholder="John" value={firstName} onChange={e => setFirstName(e.target.value)}
                        style={{ width: '100%', padding: '12px', borderRadius: '12px', border: '1px solid #e5e7eb', outline: 'none' }}
                    />
                </div>
                <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: '#1f2937', marginBottom: '8px' }}>Last Name</label>
                    <input 
                        type="text" placeholder="Doe" value={lastName} onChange={e => setLastName(e.target.value)}
                        style={{ width: '100%', padding: '12px', borderRadius: '12px', border: '1px solid #e5e7eb', outline: 'none' }}
                    />
                </div>
            </div>

            {/* DOB */}
            <div>
                 <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', fontWeight: '600', color: '#1f2937', marginBottom: '8px' }}>
                    <Calendar size={16} /> Date of Birth
                 </label>
                 <input 
                    type="date" 
                    value={dob} onChange={e => setDob(e.target.value)}
                    style={{ width: '100%', padding: '12px', borderRadius: '12px', border: '1px solid #e5e7eb', outline: 'none', fontFamily: 'inherit' }}
                />
            </div>

            {/* Literacy Status */}
            <div>
                 <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', fontWeight: '600', color: '#1f2937', marginBottom: '8px' }}>
                    <BookOpen size={16} /> Literacy Status
                 </label>
                 <div style={{ display: 'flex', gap: '12px' }}>
                     <SelectionButton 
                        label="Literate" 
                        selected={literacy === 'literate'} 
                        onClick={() => setLiteracy('literate')} 
                    />
                     <SelectionButton 
                        label="Non-Literate" 
                        selected={literacy === 'non-literate'} 
                        onClick={() => setLiteracy('non-literate')} 
                    />
                 </div>
            </div>

            {/* Communication Status */}
            <div>
                 <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', fontWeight: '600', color: '#1f2937', marginBottom: '8px' }}>
                    Communication Status
                 </label>
                 <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                     <CommOption id="deaf" label="Deaf" icon={EarOff} />
                     <CommOption id="mute" label="Mute" icon={MicOff} />
                     <CommOption id="both" label="Deaf & Mute" icon={EarOff} subIcon={MicOff} />
                 </div>
            </div>

            {/* Continue Button */}
            <button 
                onClick={handleContinue}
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

        </div>
      </div>
    </div>
  );
}
