import {Routes,Route,useLocation} from "react-router-dom";
import {Component,lazy,Suspense,useDeferredValue,useEffect,useLayoutEffect,useState} from "react";

// Share a single import promise between intent/idle prefetch and React.lazy.
// A failed speculative request is not retained in this cache.
function routeLoader(importer){
 let pending;
 return ()=>{
  if(!pending)pending=importer().catch(error=>{pending=undefined;throw error;});
  return pending;
 };
}
const loaders={
 home:routeLoader(()=>import("./pages/HomeV2.jsx")),
 works:routeLoader(()=>import("./pages/WorksV2.jsx")),
 about:routeLoader(()=>import("./pages/AboutV2.jsx")),
 project:routeLoader(()=>import("./pages/ProjectDetailV2.jsx")),
 missing:routeLoader(()=>import("./pages/NotFoundV2.jsx"))
};
const HomeV2=lazy(loaders.home),WorksV2=lazy(loaders.works),AboutV2=lazy(loaders.about);
const ProjectDetailV2=lazy(loaders.project),NotFoundV2=lazy(loaders.missing);
function routeKey(path){
 if(path==="/")return "home";
 if(/^\/works\/?$/i.test(path))return "works";
 if(/^\/about\/?$/i.test(path))return "about";
 if(/^\/work\/[^/]+\/?$/i.test(path))return "project";
 return "missing";
}
function allowPrefetch(){
 const c=navigator.connection||navigator.mozConnection||navigator.webkitConnection;
 return !document.hidden && !c?.saveData && !["slow-2g","2g","3g"].includes(c?.effectiveType) && !(c?.downlink>0 && c.downlink<1.5);
}
function prefetch(key){
 if(key && key!=="missing" && allowPrefetch())loaders[key]().catch(()=>{});
}
function useIntentPrefetch(){
 useEffect(()=>{
  const onIntent=e=>{
   if(e.type==="pointerover" && e.pointerType==="touch")return;
   const link=e.composedPath().find(node=>node instanceof HTMLAnchorElement);
   if(!link||link.hasAttribute("download")||(link.target&&link.target!=="_self"))return;
   const href=link.getAttribute("href");
   if(!href?.startsWith("#/"))return;
   const path=href.slice(1).split(/[?#]/)[0];
   prefetch(routeKey(path));
  };
  document.addEventListener("pointerover",onIntent,{passive:true});
  document.addEventListener("focusin",onIntent);
  return ()=>{
   document.removeEventListener("pointerover",onIntent);
   document.removeEventListener("focusin",onIntent);
  };
 },[]);
}
// Prefetch at most one likely next page after the current page has committed
// and the document has loaded. Never idle-prefetch the heavy case-study data.
function useIdlePrefetch(pathname){
 useEffect(()=>{
  let timeout=0,idle=0,cancelled=false;
  const next=routeKey(pathname)==="works"?"about":"works";
  const run=()=>{if(!cancelled)prefetch(next);};
  const schedule=()=>{
   if(cancelled||!allowPrefetch())return;
   timeout=window.setTimeout(()=>{
    if(cancelled)return;
    if("requestIdleCallback" in window)idle=window.requestIdleCallback(run,{timeout:2000});
    else run();
   },1200);
  };
  if(document.readyState==="complete")schedule();
  else window.addEventListener("load",schedule,{once:true});
  return ()=>{
   cancelled=true;
   window.removeEventListener("load",schedule);
   window.clearTimeout(timeout);
   if(idle&&"cancelIdleCallback" in window)window.cancelIdleCallback(idle);
  };
 },[pathname]);
}

const siteTitle="Aekapon Yubonsai";
function RouteEffects({pathname}){
 useIdlePrefetch(pathname);
 useLayoutEffect(()=>{
  window.scrollTo({top:0,behavior:"instant"});
 },[pathname]);
 useEffect(()=>{
  let active=true;
  const key=routeKey(pathname);
  const title=key==="home"?"UX/UI Designer":key==="works"?"Work":key==="about"?"About Me":key==="project"?"Project":"Page not found";
  document.title=title+" — "+siteTitle;
  if(key==="project"){
   import("./data/projects.js").then(({projects})=>{
    if(!active)return;
    const project=projects.find(p=>pathname.replace(/\/$/,"")==="/work/"+p.id);
    document.title=(project?project.title:"Page not found")+" — "+siteTitle;
   }).catch(()=>{});
  }
  return()=>{active=false;};
 },[pathname]);
 return null;
}

const statusStyle={minHeight:"100vh",display:"grid",placeContent:"center",padding:"24px",boxSizing:"border-box",textAlign:"center",background:"#f7fcff",color:"#173b52",fontFamily:"Manrope, system-ui, sans-serif"};
function useDelayedVisible(active){
 const [visible,setVisible]=useState(false);
 useEffect(()=>{
  if(!active){setVisible(false);return;}
  const id=window.setTimeout(()=>setVisible(true),250);
  return()=>window.clearTimeout(id);
 },[active]);
 return active&&visible;
}
function RouteLoading(){
 const visible=useDelayedVisible(true);
 return <main style={statusStyle} aria-busy="true">{visible&&<span role="status" aria-live="polite">Loading page…</span>}</main>;
}
function NavigationProgress({pending}){
 const visible=useDelayedVisible(pending);
 if(!visible)return null;
 // Keep the previously rendered page visible. This small status indicator
 // is non-blocking and does not change layout or require animation.
 return <div role="status" aria-live="polite" style={{position:"fixed",top:0,right:0,zIndex:9999,padding:"5px 12px",fontSize:"12px",fontFamily:"Manrope, system-ui, sans-serif",color:"#173b52",background:"#f7fcff",borderBottom:"2px solid #63c7ff",borderBottomLeftRadius:"8px",pointerEvents:"none"}}>Loading page…</div>;
}
class RouteErrorBoundary extends Component{
 state={failed:false};
 static getDerivedStateFromError(){return {failed:true};}
 render(){
  if(this.state.failed)return <main role="alert" style={statusStyle}><h1 style={{fontSize:"24px"}}>Unable to load this page</h1><p>Please refresh to try again.</p><button type="button" onClick={()=>window.location.reload()} style={{margin:"12px auto",padding:"12px 20px",borderRadius:"24px",border:"1px solid #173b52",color:"#173b52",background:"#fff",cursor:"pointer"}}>Reload page</button><a href="#/">Back to home</a></main>;
  return this.props.children;
 }
}
export default function App(){
 const location=useLocation();
 const displayed=useDeferredValue(location);
 useIntentPrefetch();
 return <><NavigationProgress pending={location.pathname!==displayed.pathname}/><Suspense fallback={<RouteLoading/>}>
 <RouteErrorBoundary key={displayed.pathname}>
 <RouteEffects pathname={displayed.pathname}/>
 <Routes location={displayed}>
 <Route path="/" element={<HomeV2/>}/>
 <Route path="/works" element={<WorksV2/>}/>
 <Route path="/about" element={<AboutV2/>}/>
 <Route path="/work/:id" element={<ProjectDetailV2/>}/>
 <Route path="*" element={<NotFoundV2/>}/>
 </Routes>
 </RouteErrorBoundary></Suspense></>;
}
