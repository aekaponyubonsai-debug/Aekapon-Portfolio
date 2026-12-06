import React, {useLayoutEffect,useState,useRef} from 'react';
import {createPortal} from 'react-dom';
import {useParams} from 'react-router-dom';
import NotFoundV2 from './NotFoundV2.jsx';
import {PortfolioShell} from '../components/portfolio-v2/PortfolioShell.jsx';
import {LightboxProvider} from '../components/Lightbox.jsx';
import {projects} from '../data/projects.js';
import ProjectDetail from './ProjectDetail.jsx';
import detailCss from '../styles/portfolio-v2/detail-reference.css?raw';

// The approved Review 21 isolates the original case study CSS in a shadow root.
// React portals retain the original HashRouter context, with no remote JSX compilation.
function CaseStudyHost({id}) {
 const ref=useRef(null),[mount,setMount]=useState(null);
 useLayoutEffect(()=>{
   const host=ref.current;
   const shadow=host.shadowRoot||host.attachShadow({mode:'open'});
   let style=shadow.querySelector('style'),target=shadow.querySelector('#detail-root');
   if(!style){style=document.createElement('style');style.textContent=detailCss;shadow.append(style);}
   if(!target){target=document.createElement('div');target.id='detail-root';shadow.append(target);}
   setMount(target);
 },[]);
 return <div id="detail-host" ref={ref}>{mount&&createPortal(<LightboxProvider key={id}><ProjectDetail/></LightboxProvider>,mount)}</div>;
}
export default function ProjectDetailV2(){
 const {id}=useParams();
 if(!projects.some(p=>p.id===id))return <NotFoundV2/>;
 return <PortfolioShell active="work"><main id="main" tabIndex={-1}><CaseStudyHost id={id}/></main></PortfolioShell>;
}
