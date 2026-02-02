import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import DomeGallery from '../components/DomeGallery';
import './DomeGalleryPage.css';

export default function DomeGalleryPage() {
  const navigate = useNavigate();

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

  // Jenny's memories
  const images = [
    '/DomeGallery/DG (1).jpg',
    '/DomeGallery/DG (2).jpg',
    '/DomeGallery/DG (3).jpg',
    '/DomeGallery/DG (4).jpg',
    '/DomeGallery/DG (5).jpg',
    '/DomeGallery/DG (6).jpg',
    '/DomeGallery/DG (7).jpg',
    '/DomeGallery/DG (8).jpg',
    '/DomeGallery/DG (9).jpg',
    '/DomeGallery/DG (10).jpg',
    '/DomeGallery/DG (11).jpg',
    '/DomeGallery/DG (12).jpg',
    '/DomeGallery/DG (13).jpg',
    '/DomeGallery/DG (14).jpg',
    '/DomeGallery/DG (15).jpg',
    '/DomeGallery/DG (16).jpg',
    '/DomeGallery/DG (17).jpg',
    '/DomeGallery/DG (18).jpg',
    '/DomeGallery/DG (19).jpg',
    '/DomeGallery/DG (20).jpg',
    '/DomeGallery/DG (21).jpg',
    '/DomeGallery/DG (22).jpg',
    '/DomeGallery/DG (23).jpg',
    '/DomeGallery/DG (24).jpg',
    '/DomeGallery/DG (25).jpg',
    '/DomeGallery/DG (26).jpg',
    '/DomeGallery/DG (27).jpg',
    '/DomeGallery/DG (28).jpg',
    '/DomeGallery/DG (29).jpg',
    '/DomeGallery/DG (30).jpg',
    '/DomeGallery/DG (31).jpg'
  ];

  return (
    <div className="dome-gallery-page">
      <div className="confetti-container"></div>
      
      <button className="back-button" onClick={() => navigate('/')}>
        <span className="arrow">←</span>
        <span className="button-text">Back to Home</span>
      </button>

      <div className="page-header-overlay">
        <h1>Jenny's Journey</h1>
        <p className="page-subtitle">Mga mememories ni bossing</p>
      </div>

      <div className="dome-gallery-container">
        <DomeGallery
          images={images}
          fit={0.8}
          minRadius={600}
          maxVerticalRotationDeg={0}
          segments={34}
          dragDampening={2}
          grayscale={false}
        />
      </div>
    </div>
  );
}
