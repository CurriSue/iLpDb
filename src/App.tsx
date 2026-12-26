import { HashRouter, Route, Routes } from "react-router-dom";
import Startseite from "./pages/Startseite";
import Schulstufe from "./pages/Schulstufe";
import Schulart from "./pages/Schulart";
import Lehrplan from "./pages/Lehrplan";

// HashRouter, damit Direktlinks auf GitHub Pages ohne Server-Konfiguration funktionieren.
export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Startseite />} />
        <Route path="/:schulstufe" element={<Schulstufe />} />
        <Route path="/:schulstufe/:schulart" element={<Schulart />} />
        <Route path="/:schulstufe/:schulart/:fach" element={<Lehrplan />} />
      </Routes>
    </HashRouter>
  );
}
