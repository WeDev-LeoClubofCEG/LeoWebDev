// src/components/CountdownPage.jsx
import React, { useEffect, useState } from "react";
import './CountdownPage.css';
import logoSrc from '../assets/leo logo blue.png';

const CountdownPage = ({ onFinish }) => {
  const getNextFriday3PM = () => {
    const now = new Date();
    const day = now.getDay();
    const daysUntilFriday = (5 - day + 7) % 7 || 7;
    const target = new Date(now);
    target.setDate(now.getDate() + daysUntilFriday);
    target.setHours(15, 0, 0, 0);
    return target;
  };

  const calculateTimeLeft = () => {
    const difference = getNextFriday3PM() - new Date();
    return {
      total: difference,
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      const updated = calculateTimeLeft();
      setTimeLeft(updated);
      if (updated.total <= 0) {
        clearInterval(timer);
        onFinish(); // Swap to main site
      }
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="countdown-container">
      {/* Background visual effects */}
      <div className="glow-bg"></div>
      <div className="gradient-overlay"></div>
      <div className="particle-layer">
        {Array.from({ length: 25 }).map((_, index) => (
          <div
            key={index}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              animationDuration: `${5 + Math.random() * 10}s`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Foreground content */}
      <div className="countdown-content">
        <img src={logoSrc} alt="Leo Club Logo" className="leo-logo" />
        <h1 className="club-name">Leo Club of CEG</h1>
        <h2 className="title">🚀 Launching Soon</h2>
        <h3 className="timer">
          {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m {timeLeft.seconds}s
        </h3>
      </div>
    </div>
  );
};

export default CountdownPage;
