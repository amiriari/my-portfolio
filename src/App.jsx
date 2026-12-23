import { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import ariana from "./assets/ariana.png";
import pomegranate from "./assets/pomegranate.png";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Ethos from "./pages/Ethos";
import "./App.css";

function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav className="nav">
      <div className="nav-right">
        <img
          src={pomegranate}
          alt="menu"
          className="pomegranate-btn"
          onClick={() => setMenuOpen(!menuOpen)}
        />
        {menuOpen && (
          <div className="dropdown">
            <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
            <Link to="/about" onClick={() => setMenuOpen(false)}>About Me</Link>
            <Link to="/projects" onClick={() => setMenuOpen(false)}>Projects</Link>
          </div>
        )}
      </div>
    </nav>
  );
}

function Home() {
  return (
    <main className="main">
      <img src={ariana} alt="ariana" className="ariana-logo" />
      <div className="home-intro">
        <p className="home-tagline">i design products and build them, from user research to front-end code.</p>
        <Link to="/projects" className="home-link">View my work</Link>
      </div>
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="homepage">
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/ethos" element={<Ethos />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
