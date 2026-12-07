import React, { useEffect, useRef } from "react";
import "./Contact.css";

const Contact = () => {
  const canvasRef = useRef(null);
  let particlesArray = [];

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 1.8 + 0.7;
        this.speedX = Math.random() * 1.2 - 0.6;
        this.speedY = Math.random() * 1.2 - 0.6;
        this.color = Math.random() > 0.5 ? "#d9b3ff" : "#a37cf0";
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
        ctx.shadowBlur = 18;
        ctx.shadowColor = this.color;
        ctx.fill();
      }
    }

    function initParticles() {
      particlesArray = [];
      for (let i = 0; i < 170; i++) {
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

    resizeCanvas();
    animate();

    window.addEventListener("resize", resizeCanvas);
    return () => window.removeEventListener("resize", resizeCanvas);
  }, []);

  return (
    <div className="contact-page">
      <canvas ref={canvasRef} className="particle-canvas" />
      <h1 className="contact-title">Contact Us</h1>
      <div className="contact-container">
        {/* Map */}
        <div className="map-container">
          <iframe
            title="Leo club of CEG"
            src="https://maps.google.com/maps?q=CEG%20Square,%20Anna%20University&t=&z=17&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0, borderRadius: "20px" }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        {/* Details */}
        <div className="contact-details">
          <p>
            <strong>Email:</strong>{" "}
            <a href="mailto:leoclub.hr@gmail.com">leoclub.hr@gmail.com</a>
          </p>
          <p>
            <strong>Address:</strong>
            <br />
            LEO Club of CEG
            <br />
            College of Engineering Guindy
            <br />
            Anna University
            <br />
            Chennai – 600025
          </p>
          <p>To contribute to our service, contact:</p>
          <p>
            <strong>LEO KANISHKA K</strong>
          </p>
          <p>86107 49917</p>

          <div className="social-icons">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="https://cdn-icons-png.flaticon.com/512/174/174855.png"
                alt="Instagram"
              />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="https://cdn-icons-png.flaticon.com/512/145/145802.png"
                alt="Facebook"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
