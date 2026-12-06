import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Nav from "./components/Nav.jsx";
import Footer from "./components/Footer.jsx";
import HomeV2 from "./pages/HomeV2.jsx";
import legacyCss from "./styles/global.css?raw";
import Works from "./pages/Works.jsx";
import About from "./pages/About.jsx";
import ProjectDetail from "./pages/ProjectDetail.jsx";
import NotFound from "./pages/NotFound.jsx";
import { LightboxProvider } from "./components/Lightbox.jsx";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const {pathname}=useLocation();
  if(pathname === "/") return <LightboxProvider><ScrollToTop/><HomeV2/></LightboxProvider>;
  return (
    <LightboxProvider>
      <ScrollToTop />
      <style>{legacyCss}</style>
      <Nav />
      <main>
        <Routes>
          <Route path="/works" element={<Works />} />
          <Route path="/work/:id" element={<ProjectDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </LightboxProvider>
  );
}
