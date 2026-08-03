import React, { useState, useEffect, useRef } from "react";
import "./OurTeam.css";

// Load Board of Directors images
const boardImages = import.meta.glob(
  "../assets/LEO BOARD OF DIRECTORS 2025-26/*.{jpg,jpeg,JPG,JPEG,png,PNG}",
  {
    eager: true,
    import: "default",
    query: "?url",
  }
);

// Load Deputy Directors images
const deputyImages = import.meta.glob(
  "../assets/LEO DEPUTY DIRECTORS 2025-26/*.{jpg,jpeg,JPG,JPEG,png,PNG}",
  {
    eager: true,
    import: "default",
    query: "?url",
  }
);

// Parse image filenames
const parseImageData = (imageModules) =>
  Object.entries(imageModules)
    .map(([path, src]) => {
      const fileName = path.split("/").pop();
      const match = fileName.match(
        /^(\d+)_([\w\s]+)_([\w\s]+)_?\.(jpg|jpeg|png)$/i
      );
      if (!match) return null;

      const position = parseInt(match[1], 10);
      const name = match[2].trim();
      const role = match[3].trim();

      return {
        src,
        position,
        name,
        role,
        division: "Division A",
        bio: "This member contributes greatly to our team.",
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.position - b.position);

const boardMembers = parseImageData(boardImages);
const deputyDirectors = parseImageData(deputyImages);

const OurTeam = () => {
  const [selectedMember, setSelectedMember] = useState(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = selectedMember ? "hidden" : "auto";
  }, [selectedMember]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let particlesArray = [];

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", resizeCanvas);

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() * 2 - 1;
        this.speedY = Math.random() * 2 - 1;
        this.color = Math.random() > 0.5 ? "#d9b3ff" : "#c0c0c0";
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        ctx.fill();
      }
    }

    function initParticles() {
      particlesArray = [];
      for (let i = 0; i < 200; i++) {
        particlesArray.push(new Particle());
      }
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particlesArray.forEach((p) => {
        p.update();
        p.draw();
      });
      requestAnimationFrame(animate);
    }

    initParticles();
    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  const handleClick = (member) => {
    setSelectedMember(member);
  };

  const handleClose = () => {
    setSelectedMember(null);
  };

  return (
    <div className="our-team-container">
      {/* Canvas Background */}
      <canvas ref={canvasRef} className="particle-canvas"></canvas>

      <h1 className="team-heading">Board of Directors 2026-27</h1>
      <div className="team-grid">
        {boardMembers.map((member, index) => (
          <div
            className="team-card"
            key={index}
            onClick={() => handleClick(member)}
          >
            <img src={member.src} alt={member.name} className="team-img" />
            <h3 className="team-name">LEO {member.name}</h3>
            <p className="team-role">{member.role}</p>
          </div>
        ))}
      </div>

      <h1 className="team-heading">Deputy Directors 2026-27</h1>
      <div className="team-grid">
        {deputyDirectors.map((member, index) => (
          <div
            className="team-card"
            key={index}
            onClick={() => handleClick(member)}
          >
            <img src={member.src} alt={member.name} className="team-img" />
            <h3 className="team-name">LEO {member.name}</h3>
            <p className="team-role">{member.role}</p>
          </div>
        ))}
      </div>

      {selectedMember && (
        <div className="member-detail-overlay" onClick={handleClose}>
          <div
            className="member-detail-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="close-btn" onClick={handleClose}>
              ×
            </button>
            <img
              src={selectedMember.src}
              alt={selectedMember.name}
              className="detail-img"
            />
            <h2>LEO {selectedMember.name}</h2>
            <h4 className="detail-role">{selectedMember.role}</h4>
          </div>
        </div>
      )}
    </div>
  );
};

export default OurTeam;
