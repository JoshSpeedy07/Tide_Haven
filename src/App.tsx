/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import LandingPage from "./pages/LandingPage";
import TideHaven from "./pages/TideHaven";
import Squad from "./pages/Squad";
import GameInfo from "./pages/GameInfo";
import AboutUs from "./pages/AboutUs";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-brand-dark selection:bg-brand-primary selection:text-brand-dark overflow-x-hidden">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/tide-haven" element={<TideHaven />} />
          <Route path="/squad" element={<Squad />} />
          <Route path="/game-info" element={<GameInfo />} />
          <Route path="/about-us" element={<AboutUs />} />
        </Routes>
      </div>
    </Router>
  );
}
