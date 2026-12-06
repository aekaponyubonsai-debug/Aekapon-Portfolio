import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Nav from "./components/Nav.jsx";
import Footer from "./components/Footer.jsx";
import HomeV2 from "./pages/HomeV2.jsx";
import legacyCss from "./styles/global.css?raw";
import WorksV2 from "./pages/WorksV2.jsx";
import AboutV2 from "./pages/AboutV2.jsx";
import ProjectDetailV2 from "./pages/ProjectDetailV2.jsx";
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
  if(pathname === "/works") return <LightboxProvider><ScrollToTop/><WorksV2/></LightboxProvider>;
  if(pathname === "/about") return <LightboxProvider><ScrollToTop/><AboutV2/></LightboxProvider>;
  if(pathname.startsWith("/work/")) return <><ScrollToTop/><Routes><Route path="/work/:id" element={<ProjectDetailV2/>}/><Route path="*" element={<NotFound/>}/></Routes></>;
  return (
    <LightboxProvider>
      <ScrollToTop />
      <style>{legacyCss}</style>
      <Nav />
      <main>
        <Routes>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </LightboxProvider>
  );
}
