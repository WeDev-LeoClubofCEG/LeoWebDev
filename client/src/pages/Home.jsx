import React, { useEffect } from 'react';
import Gallery from '../components/Gallery';
import Footer from '../components/Footer';
import './Home.css';
import bg from "../assets/leo logo blue.png";

const Home = () => {
  useEffect(() => {
    const canvas = document.getElementById('leo-particle-canvas');
    const ctx = canvas.getContext('2d');
    let particlesArray = [];
    const numberOfParticles = 100;

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = document.querySelector('.leo-typewriter-section').offsetHeight;
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
      }

      draw() {
        ctx.fillStyle = '#9f80ff';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function init() {
      particlesArray = [];
      for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
      }
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particlesArray.forEach(p => {
        p.update();
        p.draw();
      });
      requestAnimationFrame(animate);
    }

    init();
    animate();
  }, []);

  return (
    <div className="home-container">
      <section className="leo-typewriter-section">
        <canvas id="leo-particle-canvas"></canvas>
        <div className="leo-typewriter">
    <h1>LEO Club of CEG</h1>
  <p className="leo-subtitle">Learning Experience Opportunity</p>
</div>

      </section>

      <section className="purpose-section">
        <div className="purpose-content">
          <h1>Empowering Change Through Innovation</h1><br />
          <h4>"Leadership is not a position or a title; it is an action and an example."</h4><br />
          <p>
            LEO Club of CEG is a student body of College of Engineering Guindy, which endeavours to enhance the leadership skills of students by providing them various opportunities and experiences for their overall development. The motto of our club is “Leadership, Experience and Opportunity”; the club improves the leadership and professional skills of students in addition to moulding them into responsible individuals.<br /><br />
            Our club organizes various events that fosters the spirit of social responsibility among students; the major events include THULIR and VIDIYAL. Our club has rendered its service to the society by adopting SURYA NAGAR, a slum area near Kotturpuram, Chennai. Free tuitions are given to the children of SURYA NAGAR to help fulfil their dream of acing the UPSC Civil Services Examinations. The most notable programme of our club is the free UPSC COACHING CLASSES conducted for the students of CEG, in association with ARAM IAS ACADEMY; the count of students attending these classes is increasing year-after-year.<br /><br />
            LEO Club of CEG, under the patronage of its parent club, Lions Club of South Madras, is one among the oldest functioning clubs of our college. Lions Club of South Madras is a social, non-profit organization whose aim is to meet the needs of communities. Our club is able to conduct various successful events with the support and encouragement from the parent club. In addition to the other events, our club also conducts LEO UTSAV, a fest of cultural and extra-curricular fun activities, which is organized and conducted by the students of CEG; the funds raised through this event is distributed among people requiring help in an effort to fulfil their needs.
          </p>
        </div>
      </section>

      <Gallery />

      <section className="achievements-section">
        <h2>Our Achievements</h2>
        <ul>
          <li>🎖️ Conducted 10+ community outreach programs</li>
          <li>🎖️ Organized a National Tech Symposium</li>
          <li>🎖️ Secured 1st place in State Level Hackathon</li>
          <li>🎖️ Raised ₹2L for education drives</li>
        </ul>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
