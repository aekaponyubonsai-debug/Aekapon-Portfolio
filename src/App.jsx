import {Routes,Route,useLocation} from "react-router-dom";
import {useEffect} from "react";
import HomeV2 from "./pages/HomeV2.jsx";
import WorksV2 from "./pages/WorksV2.jsx";
import AboutV2 from "./pages/AboutV2.jsx";
import ProjectDetailV2 from "./pages/ProjectDetailV2.jsx";
import NotFoundV2 from "./pages/NotFoundV2.jsx";
import {projects} from "./data/projects.js";

function RouteEffects(){
 const {pathname}=useLocation();
 useEffect(()=>{
  window.scrollTo({top:0,behavior:"instant"});
  const project=projects.find(p=>pathname==="/work/"+p.id);
  const title=pathname==="/"?"UX/UI Designer":pathname==="/works"?"Work":pathname==="/about"?"About Me":project?project.title:"Page not found";
  document.title=title+" — Aekapon Yubonsai";
 },[pathname]);
 return null;
}
export default function App(){
 return <><RouteEffects/><Routes>
 <Route path="/" element={<HomeV2/>}/>
 <Route path="/works" element={<WorksV2/>}/>
 <Route path="/about" element={<AboutV2/>}/>
 <Route path="/work/:id" element={<ProjectDetailV2/>}/>
 <Route path="*" element={<NotFoundV2/>}/>
 </Routes></>;
}
