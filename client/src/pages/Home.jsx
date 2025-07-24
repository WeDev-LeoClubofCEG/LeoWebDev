import React from 'react';
import Gallery from '../components/Gallery';
import Footer from '../components/Footer';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <section className="leo-typewriter-section">
  <div className="leo-typewriter">
    <h1>LEO Club of CEG</h1>
    <p className="leo-subtitle">Learning Experience Opportunity</p>
  </div>
</section>
      {/* Purpose Section */}
      <section className="purpose-section">
        <div className="purpose-content">
          <h1>Empowering Change Through Innovation</h1><br />
          <h4>"Leadership is not a position or a title; it is an action and an example."<br /><br /></h4>
          <p>
LEO Club of CEG is a student body of College of Engineering Guindy, which endeavours to enhance the leadership skills of students by providing them various opportunities and experiences for their overall development. The motto of our club is “Leadership, Experience and Opportunity”; the club improves the leadership and professional skills of students in addition to moulding them into responsible individuals.<br /><br />
Our club organizes various events that fosters the spirit of social responsibility among students; the major events include THULIR and VIDIYAL. Our club has rendered its service to the society by adopting SURYA NAGAR, a slum area near Kotturpuram, Chennai. Free tuitions are given to the children of SURYA NAGAR to help fulfil their dream of acing the UPSC Civil Services Examinations. The most notable programme of our club is the free UPSC COACHING CLASSES conducted for the students of CEG, in association with ARAM IAS ACADEMY; the count of students attending these classes is increasing year-after-year.<br /><br />
LEO Club of CEG, under the patronage of its parent club, Lions Club of South Madras, is one among the oldest functioning clubs of our college. Lions Club of South Madras is a social, non-profit organization whose aim is to meet the needs of communities. Our club is able to conduct various successful events with the support and encouragement from the parent club. In addition to the other events, our club also conducts LEO UTSAV, a fest of cultural and extra-curricular fun activities, which is organized and conducted by the students of CEG; the funds raised through this event is distributed among people requiring help in an effort to fulfil their needs.<br /><br />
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
