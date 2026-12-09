// Sam Goldberg
// 12/5/26
// The routing for the website

import { Routes, Route, Link } from "react-router-dom";
import Careers from "./pages/Careers";
import Home from "./pages/Home";
import Resources from "./pages/Resources";
import FamousScientistsPage from "./pages/FamousScientists";
import GuestList from "./pages/GuestList";

export default function App() {
  return (
    <>
      <nav className="navbar navbar-expand navbar-dark bg-success px-3 mb-4 justify-content-center">
        <div className="navbar-nav">
          <Link className="nav-link fs-5 text-dark" to="/">Home</Link>
          <Link className="nav-link fs-5 text-dark" to="/Careers">Science Jobs</Link>
          <Link className="nav-link fs-5 text-dark" to="/FamousScientists">Famous Scientists</Link>
          <Link className="nav-link fs-5 text-dark" to="/Resources">Resources</Link>
          <Link className="nav-link fs-5 text-light" to="/GuestList">Sign the Guestlist!</Link>
        </div>
      </nav>

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Careers" element={<Careers />} />
          <Route path="/FamousScientists" element={<FamousScientistsPage />} />
          <Route path="/Resources" element={<Resources />} />
          <Route path="/GuestList" element={<GuestList />} />
        </Routes>
      </main>
    </>
  )
}