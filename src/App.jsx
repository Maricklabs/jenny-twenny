import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import Landing from './pages/Landing';
import BounceCardsPage from './pages/BounceCardsPage';
import DomeGalleryPage from './pages/DomeGalleryPage';
import VideoGreetingsPage from './pages/VideoGreetingsPage';
import SecretPage from './pages/SecretPage';
import './App.css';

function AudioManager() {
  const location = useLocation();
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // Lower volume to 5% on VideoGreetings page, full volume on all other pages
    if (location.pathname === '/video-greetings') {
      audio.volume = 0.05;
    } else {
      audio.volume = 1.0;
    }

    audio.play().catch(err => {
      console.log('Autoplay prevented. User interaction required:', err);
    });
  }, [location.pathname]);

  return (
    <audio
      ref={audioRef}
      src="/BGAudio.mp3"
      loop
      autoPlay
      style={{ display: 'none' }}
    />
  );
}

function App() {
  return (
    <Router>
      <AudioManager />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/bounce-cards" element={<BounceCardsPage />} />
        <Route path="/dome-gallery" element={<DomeGalleryPage />} />
        <Route path="/video-greetings" element={<VideoGreetingsPage />} />
        <Route path="/secret" element={<SecretPage />} />
      </Routes>
    </Router>
  );
}

export default App;
