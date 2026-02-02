import { useNavigate } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react';
import Stack from '../components/Stack';
import './VideoGreetingsPage.css';

export default function VideoGreetingsPage() {
  const navigate = useNavigate();
  const [selectedVideo, setSelectedVideo] = useState(null);
  const videoRef = useRef(null);

  useEffect(() => {
    // Create confetti elements
    const confettiCount = window.innerWidth <= 768 ? 30 : 50;
    const confettiContainer = document.querySelector('.confetti-container');
    
    if (confettiContainer) {
      for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.animationDelay = Math.random() * 5 + 's';
        confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
        confetti.style.backgroundColor = ['#FF6B9D', '#9B59D0', '#FFD700', '#667eea', '#764ba2'][Math.floor(Math.random() * 5)];
        confetti.style.opacity = Math.random() * 0.5 + 0.3;
        confettiContainer.appendChild(confetti);
      }
    }
  }, []);

  // Video greetings data - Using YouTube Shorts
  const videoGreetings = [
    { 
      src: 'https://www.youtube.com/embed/5oNOW39mE70', 
      name: 'Hannah D' 
    },
    { 
      src: 'https://www.youtube.com/embed/dP4eJfPmyO4', 
      name: 'Hannah F take 1' 
    },
    { 
      src: 'https://www.youtube.com/embed/E8i0lk8dShY', 
      name: 'Hannah F take 2' 
    },
    { 
      src: 'https://www.youtube.com/embed/W5YwUWNEvx0', 
      name: 'Luisa & Labubu' 
    },
    { 
      src: 'https://www.youtube.com/embed/jTF_zNz72ao', 
      name: 'Perlas' 
    }
  ];

  const handleVideoClick = (video) => {
    setSelectedVideo(video);
    setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.play().catch(err => console.log('Autoplay prevented:', err));
      }
    }, 100);
  };

  const closeModal = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setSelectedVideo(null);
  };

  const cards = videoGreetings.map((video, i) => (
    <div 
      key={i} 
      className="video-card"
      onClick={() => handleVideoClick(video)}
      style={{ cursor: 'pointer' }}
    >
      <iframe
        src={video.src}
        frameBorder="0"
        allow="autoplay"
        style={{ width: '100%', height: '100%', objectFit: 'cover', pointerEvents: 'none' }}
      />
      <div className="video-overlay">
        <div className="play-icon">▶</div>
        <p className="video-label">{video.name}</p>
      </div>
    </div>
  ));

  return (
    <>
      <div className="video-greetings-page">
        <div className="confetti-container"></div>
        
        <button className="back-button" onClick={() => navigate('/')}>
          <span className="arrow">←</span>
          <span className="button-text">Back to Home</span>
        </button>

        <div className="page-header">
          <h1>Greetings from Girlypops</h1>
          <p className="page-subtitle">From Frozen Foods Bagsakan + Luisa</p>
        </div>

        <div className="stack-wrapper">
          <div style={{ width: 400, height: 500 }}>
            <Stack
              randomRotation={false}
              sensitivity={200}
              sendToBackOnClick={true}
              cards={cards}
              autoplay={false}
              autoplayDelay={3000}
              pauseOnHover={false}
            />
          </div>
        </div>

        <div className="page-footer">
          <p className="footer-text">Click a card to watch / Swipe for next </p>
        </div>
      </div>

      {/* Video Modal */}
      {selectedVideo && (
        <div className="video-modal" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal" onClick={closeModal}>×</button>
            <h2>{selectedVideo.name}</h2>
            <iframe
              src={selectedVideo.src}
              frameBorder="0"
              allow="autoplay"
              className="modal-video"
              style={{ width: '100%', height: '100%' }}
            />
          </div>
        </div>
      )}
    </>
  );
}
