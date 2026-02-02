import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SplitText from '../components/SplitText';
import './Landing.css';

export default function Landing() {
  const navigate = useNavigate();
  const [hoveredButton, setHoveredButton] = useState(null);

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

  const buttons = [
    {
      id: 'cooky',
      character: 'COOKY',
      label: 'Best Photos',
      route: '/bounce-cards',
      color: '#FF6B9D',
      gif: '/cooky.gif'
    },
    {
      id: 'tata',
      character: 'TATA',
      label: 'Mememories',
      route: '/dome-gallery',
      color: '#9B59D0',
      gif: '/tata.gif'
    },
    {
      id: 'chimmy',
      character: 'CHIMMY',
      label: 'Video Greetings',
      route: '/video-greetings',
      color: '#FFD700',
      gif: '/chimmy.gif'
    }
  ];

  return (
    <div className="landing-page">
      <div className="confetti-container"></div>
      
      <div className="greeting-container">
        <div className="greeting-text">
          <SplitText
            text="🎉BT21 greets Jenny a"
            className="greeting-line"
            delay={50}
            duration={1.25}
            ease="power3.out"
            splitType="chars"
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.1}
            rootMargin="-100px"
            textAlign="center"
          />
          <SplitText
            text="Happy 20th Birthday! 🎂✨"
            className="greeting-line"
            delay={50}
            duration={1.25}
            ease="power3.out"
            splitType="chars"
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.1}
            rootMargin="-100px"
            textAlign="center"
          />
        </div>
      </div>

      <div className="buttons-container">
        {buttons.map((btn) => (
          <div
            key={btn.id}
            className={`character-button ${hoveredButton === btn.id ? 'hovered' : ''}`}
            onMouseEnter={() => setHoveredButton(btn.id)}
            onMouseLeave={() => setHoveredButton(null)}
            onClick={() => navigate(btn.route)}
            style={{ '--btn-color': btn.color }}
          >
            <div className="character-name">{btn.character}</div>
            <div className="character-animation">
              <img 
                src={btn.gif} 
                alt={btn.character} 
                className="character-gif"
              />
            </div>
            <div className="button-label">{btn.label}</div>
          </div>
        ))}
      </div>

      {/* Secret button - small and hidden */}
      <button 
        className="secret-button" 
        onClick={() => navigate('/secret')}
        aria-label="Secret page"
      >
        ✨
      </button>
    </div>
  );
}
