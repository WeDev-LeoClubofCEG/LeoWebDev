import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/NavBar.jsx";
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import Events from "./pages/Events";
import Activities from "./pages/Activities";
import QuestionBank from "./pages/QuestionBank";
import OurTeam from "./pages/OurTeam";
import Library from "./pages/Library";
import Contact from "./pages/Contact";
import './App.css';

const App = () => {
  return (
    <Router>
      <Navbar />
      <div className="main-content"> {/* 👈 Add this wrapper */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/events" element={<Events />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/question-bank" element={<QuestionBank />} />
          <Route path="/our-team" element={<OurTeam />} />
          <Route path="/library" element={<Library />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
