import {Routes,Route,useLocation} from "react-router-dom";
import {Component,lazy,Suspense,useEffect} from "react";

const HomeV2=lazy(()=>import("./pages/HomeV2.jsx"));
const WorksV2=lazy(()=>import("./pages/WorksV2.jsx"));
const AboutV2=lazy(()=>import("./pages/AboutV2.jsx"));
const ProjectDetailV2=lazy(()=>import("./pages/ProjectDetailV2.jsx"));
const NotFoundV2=lazy(()=>import("./pages/NotFoundV2.jsx"));

const siteTitle="Aekapon Yubonsai";
function RouteEffects(){
 const {pathname}=useLocation();
 useEffect(()=>{
  let active=true;
  window.scrollTo({top:0,behavior:"instant"});
  const title=pathname==="/"?"UX/UI Designer":pathname==="/works"?"Work":pathname==="/about"?"About Me":pathname.startsWith("/work/")?"Project":"Page not found";
  document.title=title+" — "+siteTitle;
  // Do not download case-study data on Home, Works or About.
  // Ignore a delayed title if the visitor has already left this route.
  if(pathname.startsWith("/work/")){
   import("./data/projects.js").then(({projects})=>{
    if(!active)return;
    const project=projects.find(p=>pathname==="/work/"+p.id);
    document.title=(project?project.title:"Page not found")+" — "+siteTitle;
   }).catch(()=>{});
  }
  return()=>{active=false;};
 },[pathname]);
 return null;
}

const statusStyle={minHeight:"100vh",display:"grid",placeContent:"center",padding:"24px",boxSizing:"border-box",textAlign:"center",background:"#f7fcff",color:"#173b52",fontFamily:"Manrope, system-ui, sans-serif"};
function RouteLoading(){
 return <main role="status" aria-live="polite" style={statusStyle}>Loading page…</main>;
}
// Cached HTML from an earlier deployment can reference a retired chunk.
// Provide a recovery action rather than leaving an empty page or reload loop.
class RouteErrorBoundary extends Component{
 state={failed:false};
 static getDerivedStateFromError(){return {failed:true};}
 render(){
  if(this.state.failed)return <main role="alert" style={statusStyle}><h1 style={{fontSize:"24px"}}>Unable to load this page</h1><p>Please refresh to try again.</p><button type="button" onClick={()=>window.location.reload()} style={{margin:"12px auto",padding:"12px 20px",borderRadius:"24px",border:"1px solid #173b52",color:"#173b52",background:"#fff",cursor:"pointer"}}>Reload page</button><a href="#/">Back to home</a></main>;
  return this.props.children;
 }
}
export default function App(){
 const {pathname}=useLocation();
 return <><RouteEffects/><RouteErrorBoundary key={pathname}><Suspense fallback={<RouteLoading/>}><Routes>
 <Route path="/" element={<HomeV2/>}/>
 <Route path="/works" element={<WorksV2/>}/>
 <Route path="/about" element={<AboutV2/>}/>
 <Route path="/work/:id" element={<ProjectDetailV2/>}/>
 <Route path="*" element={<NotFoundV2/>}/>
 </Routes></Suspense></RouteErrorBoundary></>;
}
