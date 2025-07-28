// Achievements.jsx
import React from "react";
import "./Achievements.css"; // Make sure you create and style this CSS file accordingly

const Achievements = () => {
  return (
    <section className="achievements-section">
      <h2>Our Achievements</h2>
      <div className="timeline">
        <div className="timeline-card left">
          <div className="card-header purple">LEO Utsav’25</div>
          <div className="card-body">
            <p>
              Hosted a fundraising fest and donated the proceeds to support Kayar village welfare.
            </p>
            <span className="year">2025</span>
          </div>
        </div>

        <div className="timeline-card right">
          <div className="card-header violet">Joy Across the Sea</div>
          <div className="card-body">
            <p>
              Held a virtual cultural exchange with Sri Lanka, celebrating creativity and unity.
            </p>
            <span className="year">2025</span>
          </div>
        </div>

        <div className="timeline-card left">
          <div className="card-header indigo">UPSC Coaching</div>
          <div className="card-body">
            <p>
              Offered free UPSC classes with expert sessions to empower aspiring civil servants.
            </p>
            <span className="year">2025</span>
          </div>
        </div>

        <div className="timeline-card right">
          <div className="card-header blue">Thulir’25</div>
          <div className="card-body">
            <p>
              Conducted fun learning activities and distributed stationery to children in Surya Nagar.
            </p>
            <span className="year">2025</span>
          </div>
        </div>

        <div className="timeline-card left">
          <div className="card-header blue">Vidiyal’25</div>
          <div className="card-body">
            <p>
              Organized an educational museum trip and gifted school kits to underprivileged kids.
            </p>
            <span className="year">2025</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
