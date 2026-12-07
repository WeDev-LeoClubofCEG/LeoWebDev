// import React, { useEffect, useRef } from "react";
// import "./QuestionBank.css";

// // Import college images
// import cegImg from "../assets/colleges/CEG.jpg";
// import actechImg from "../assets/colleges/ACTech.jpg";
// import sapImg from "../assets/colleges/SAP.jpg";

// const QuestionBank = () => {
//   const canvasRef = useRef(null);
//   let particlesArray = [];

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     const ctx = canvas.getContext("2d");

//     const resizeCanvas = () => {
//       canvas.width = window.innerWidth;
//       canvas.height = window.innerHeight;
//       initParticles();
//     };

//     class Particle {
//       constructor() {
//         this.x = Math.random() * canvas.width;
//         this.y = Math.random() * canvas.height;
//         this.size = Math.random() * 1.8 + 0.7;
//         this.speedX = Math.random() * 1.2 - 0.6;
//         this.speedY = Math.random() * 1.2 - 0.6;
//         this.color = Math.random() > 0.5 ? "#d9b3ff" : "#a37cf0"; // dual-tone glow
//       }

//       update() {
//         this.x += this.speedX;
//         this.y += this.speedY;

//         if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
//         if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
//       }

//       draw() {
//         ctx.beginPath();
//         ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
//         ctx.fillStyle = this.color;
//         ctx.shadowBlur = 18;
//         ctx.shadowColor = this.color;
//         ctx.fill();
//       }
//     }

//     function initParticles() {
//       particlesArray = [];
//       for (let i = 0; i < 150; i++) {
//         particlesArray.push(new Particle());
//       }
//     }

//     function animate() {
//       ctx.clearRect(0, 0, canvas.width, canvas.height);
//       particlesArray.forEach((p) => {
//         p.update();
//         p.draw();
//       });
//       requestAnimationFrame(animate);
//     }

//     resizeCanvas();
//     animate();

//     window.addEventListener("resize", resizeCanvas);
//     return () => window.removeEventListener("resize", resizeCanvas);
//   }, []);

//   const folderData = [
//     {
//       name: "AC TECH",
//       url: "https://drive.google.com/drive/folders/1PZucjQPj3xVLGoLI17WNHjiMJFZ1AYzX",
//       image: actechImg,
//     },
//     {
//       name: "CEG",
//       url: "https://drive.google.com/drive/folders/1tkB5ivu1IVQsf3YlFZZSfkq3SoUKky4h",
//       image: cegImg,
//     },
//     {
//       name: "SAP",
//       url: "https://drive.google.com/drive/folders/1I83MfLzv3IVmYsCekXtQlTlXNdQ-kio2",
//       image: sapImg,
//     },
//   ];

//   return (
//     <div className="question-bank">
//       <canvas ref={canvasRef} className="particle-canvas" />
//       <h1 className="qb-title">Question Bank</h1>
//       <div className="folder-grid">
//         {folderData.map(({ name, url, image }) => (
//           <a
//             key={name}
//             href={url}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="folder-card"
//           >
//             <img src={image} alt={name} className="college-img" />
//             <span className="folder-name">{name}</span>
//           </a>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default QuestionBank;


