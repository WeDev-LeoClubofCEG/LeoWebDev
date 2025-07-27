import React, { useEffect, useRef } from "react";
import "./AboutUs.css";

const AboutUs = () => {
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
      for (let i = 0; i < 180; i++) {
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
    <div className="aboutus-page">
      <canvas ref={canvasRef} className="particle-canvas" />
      <h1 className="aboutus-title">About Us</h1>
      <div className="aboutus-container">
         <p>
          The <strong>LEO Club of CEG</strong> is a student body of the <strong>College of Engineering Guindy (CEG)</strong>, which endeavors to enhance the leadership aptitude of students by providing them with myriad opportunities and experiences aimed at their overall development.
        </p>
        <p>
          With its determined motto of <em>"Leadership, Experience, and Opportunity"</em>, the LEO Club of CEG is where students cherish every opportunity to hone their leadership and professional skills to mould themselves into responsible individuals.
        </p>
        <p>
          The club organizes various events that foster the spirit of social responsibility among students; the signature events aimed at community well-being and development are <strong>THULIR</strong> and <strong>VIDIYAL</strong>.
        </p>
        <p>
          The club has rendered its service to society by adopting <strong>SURYA NAGAR</strong>, a slum area near Kotturpuram, Chennai. Free tuitions are given to the children of SURYA NAGAR to help fulfil their dream of acing the <strong>UPSC Civil Services Examinations</strong>.
        </p>
        <p>
          The most notable program of the club is the <strong>Free UPSC Coaching Classes</strong> conducted for the students of CEG in association with <strong>ARAM IAS ACADEMY</strong>; the count of students attending these classes has been increasing annually.
        </p>
        <p>
          The LEO Club of CEG, under the patronage of its parent club, <strong>Lions Club of South Madras</strong>, is one of the oldest functioning clubs of the college. The Lions Club of South Madras is a social, non-profit organization aimed at meeting the needs of communities.
        </p>
        <p>
          With indispensable support and encouragement from the parent club, the LEO Club of CEG conducts a multitude of events, including <strong>LEO UTSAV</strong>—a fest of cultural and extracurricular fun activities that raises funds to donate to people or organizations seeking aid in unprecedented times of emergency and distress.
        </p>
      </div>
    </div>
  );
};

export default AboutUs;
