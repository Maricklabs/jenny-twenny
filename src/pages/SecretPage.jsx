import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import './SecretPage.css';

export default function SecretPage() {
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

  return (
    <div className="secret-page">
      <div className="confetti-container"></div>
      
      <button className="back-button" onClick={() => navigate('/')}>
        <span className="arrow">←</span>
        <span className="button-text">Back to Home</span>
      </button>

      <div className="secret-content">
        <div className="secret-header">
          <h1>Special Message for my Baby✨</h1>
        </div>

        <div className="message-container">
          <div className="message-box">
            <p className="message-text">
              Happy 20th Birthday JennyBaby!!! 🥳💝
            </p>
            <p className="message-text">
             Thank God for the 2 decades of your wonderful existence! Thanks also for taking a chance with me, everytime na kasama kita there's nothing but laughter and love. 
            </p>
            <p className="message-text">
              Every smile of yours brightens up my day and I'm really and I mean really thankful to have met you, and I am glad to walk this journey with you. Remember that I always wish you Blessings, Good Luck, Good Health, and Happiness in everything you do.. 

            </p>
            <p className="message-text">
              May this year bring you endless joy, success in all your endeavors, 
              and all the happiness your heart can hold. You deserve nothing but 
              the best!
            </p>
            <p className="message-text">
              Stay you bozz, my Unbothered but Soaper Caring Ms. WVSUnay! Praying for your success babiii, Iloveyousomuch!! - I'll be right here, loving you more everyday. 
            </p>
            <p className="message-text">
              Always yours, Always in All Ways. Happy Birthday! 🎂✨
            </p>
            <p className="message-signature">
              With love,<br />
              Marick
            </p>
          </div>

          <div className="decorative-elements">
            <span className="heart">🩷</span>
            <span className="heart">💖</span>
            <span className="heart">💛</span>
          </div>
        </div>
      </div>
    </div>
  );
}
