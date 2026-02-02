import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import BounceCards from '../components/BounceCards';
import './BounceCardsPage.css';

export default function BounceCardsPage() {
  const navigate = useNavigate();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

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

  // Jenny's pictures
  const images = [
    "/BounceCards/BC (1).jpeg",
    "/BounceCards/BC (2).jpg",
    "/BounceCards/BC (3).jpeg",
    "/BounceCards/BC (4).jpeg",
    "/BounceCards/BC (5).jpeg",
    "/BounceCards/BC (6).jpeg",
    "/BounceCards/BC (7).jpeg"
  ];

  const desktopTransformStyles = [
    "rotate(8deg) translate(-210px)",
    "rotate(4deg) translate(-140px)",
    "rotate(0deg) translate(-70px)",
    "rotate(-3deg)",
    "rotate(3deg) translate(70px)",
    "rotate(-4deg) translate(140px)",
    "rotate(-8deg) translate(210px)"
  ];

  const mobileTransformStyles = [
    "rotate(5deg) translateY(-180px)",
    "rotate(-3deg) translateY(-130px)",
    "rotate(3deg) translateY(-80px)",
    "rotate(-2deg) translateY(-30px)",
    "rotate(2deg) translateY(20px)",
    "rotate(-3deg) translateY(70px)",
    "rotate(3deg) translateY(120px)"
  ];

  const transformStyles = isMobile ? mobileTransformStyles : desktopTransformStyles;

  return (
    <div className="bounce-cards-page">
      <div className="confetti-container"></div>
      
      <button className="back-button" onClick={() => navigate('/')}>
        <span className="arrow">←</span>
        <span className="button-text">Back to Home</span>
      </button>

      <div className="page-header">
        <h1>Jenny's Ganda Moments</h1>
        <p className="page-subtitle">Soaper sarap mo naman boss!</p>
      </div>

      <div className="bounce-cards-wrapper">
        <BounceCards
          className="custom-bounceCards"
          images={images}
          containerWidth={isMobile ? 200 : 700}
          containerHeight={isMobile ? 450 : 550}
          animationDelay={1}
          animationStagger={0.08}
          easeType="elastic.out(1, 0.5)"
          transformStyles={transformStyles}
          enableHover={true}
        />
      </div>

      <div className="page-footer">
        <p className="footer-text">Hover to interact</p>
      </div>
    </div>
  );
}
