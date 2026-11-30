import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Routes, Route } from "react-router";
import { App } from "./pages/App/App";
import { Experiences } from "./pages/Experiences/Experiences";
import { Projects } from "./pages/Projects/Projects";
import { Skills } from "./pages/Skills/Skills";
import { Educations } from "./pages/Educations/Educations";
import { Certifications } from "./pages/Certifications/Certifications";
import { Expertise } from "./pages/Expertise/Expertise";

createRoot(document.getElementById("root")!).render(
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<App />} />
            <Route path="/expertise" element={<Expertise />} />
            <Route path="/experiences" element={<Experiences />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/educations" element={<Educations />} />
            <Route path="/certifications" element={<Certifications />} />
        </Routes>
    </BrowserRouter>,
);
