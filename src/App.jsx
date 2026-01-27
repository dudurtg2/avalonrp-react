import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";

import Home from "./pages/Home.jsx";
import Guias from "./pages/Guias.jsx";
import Postagens from "./pages/Postagens.jsx";
import NotFound from "./pages/NotFound.jsx";

import Alpha1 from "./components/postagens/alpha1-0.jsx";
import Indev098 from "./components/postagens/indev0-98.jsx";
export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/guias" element={<Guias />} />
        <Route path="/postagens" element={<Postagens />} />
        <Route path="/postagens/alpha1-0" element={<Alpha1 />} />
        <Route path="/postagens/indev0-98" element={<Indev098 />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <SiteFooter />
    </>
  );
}
