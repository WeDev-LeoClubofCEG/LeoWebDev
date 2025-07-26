import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/NavBar.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx"; 
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import Events from "./pages/Events";
import QuestionBank from "./pages/QuestionBank";
import OurTeam from "./pages/OurTeam";
import Library from "./pages/Library";
import Contact from "./pages/Contact";
import './App.css';

const App = () => {
  return (
    <Router>
      <ScrollToTop />
      <Navbar />
      <div className="main-content"> 
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/events" element={<Events />} />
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
