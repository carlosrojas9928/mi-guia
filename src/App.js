import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import RoadmapPage from "./pages/RoadmapPage";
import LinkedInPage from "./pages/LinkedInPage";
import SetupPage from "./pages/SetupPage";
import ProjectPlanPage from "./pages/ProjectPlanPage";
import PrototypePage from "./pages/PrototypePage";
import LandingPage from "./pages/LandingPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"          element={<Home />} />
        <Route path="/roadmap"   element={<RoadmapPage />} />
        <Route path="/linkedin"  element={<LinkedInPage />} />
        <Route path="/setup"     element={<SetupPage />} />
        <Route path="/proyecto"  element={<ProjectPlanPage />} />
        <Route path="/prototipo" element={<PrototypePage />} />
        <Route path="/landing"   element={<LandingPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;