import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { UserProvider } from './context/UserContext';
import { SpeechProvider } from './context/SpeechContext';
import BottomNav from './components/BottomNav';
import Home from './pages/Home';
import Voice from './pages/Voice';
import Profile from './pages/Profile';
import Messages from './pages/Messages';
import Landing from './pages/landing/Landing';
import Auth from './pages/auth/Auth';
import Onboarding from './pages/onboarding/Onboarding';

function Layout() {
  const location = useLocation();
  const hideNavRoutes = ['/landing', '/auth', '/onboarding'];
  const showNav = !hideNavRoutes.includes(location.pathname);

  return (
    <div className="app-container">
      <main style={{ paddingBottom: showNav ? 'var(--nav-height)' : '0' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/voice" element={<Voice />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/landing" element={<Landing />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/onboarding" element={<Onboarding />} />
        </Routes>
      </main>
      {showNav && <BottomNav />}
    </div>
  );
}

function App() {
  return (
    <UserProvider>
      <SpeechProvider>
        <Router>
          <Layout />
        </Router>
      </SpeechProvider>
    </UserProvider>
  );
}

export default App;
