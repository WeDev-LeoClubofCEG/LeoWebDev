import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import CountdownPage from "./components/CountdownPage.jsx"; // new import

import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import Events from "./pages/Events";
// import QuestionBank from "./pages/QuestionBank";
import OurTeam from "./pages/OurTeam";
import Library from "./pages/Library";
import Contact from "./pages/Contact";
import './App.css';

const App = () => {
  const [launchReady, setLaunchReady] = useState(false);

  useEffect(() => {
    document.title = "Leo Club Of CEG";
    const now = new Date();
    const target = new Date();
    const currentDay = now.getDay();
    const daysUntilFriday = (5 - currentDay + 7) % 7 || 7;

    target.setDate(now.getDate() + daysUntilFriday);
    target.setHours(16, 0, 0, 0); // 4 PM Friday

    if (now >= target) {
      setLaunchReady(true);
    }
  }, []);

  //if (!launchReady) {return <CountdownPage onFinish={() => setLaunchReady(true)} />;}

  return (
    <Router>
      <ScrollToTop />
      <Navbar />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/events" element={<Events />} />
          {/* <Route path="/question-bank" element={<QuestionBank />} /> */}
          <Route path="/our-team" element={<OurTeam />} />
          <Route path="/library" element={<Library />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
