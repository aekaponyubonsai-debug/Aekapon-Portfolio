import {useState,useEffect,createContext,useContext,useCallback,useRef} from "react";
const LightboxCtx=createContext(null);
export function LightboxProvider({children}){
 const [img,setImg]=useState(null);
 const trigger=useRef(null),dialog=useRef(null),closeButton=useRef(null);
 const open=useCallback((src,alt)=>{
  if(!src)return;
  let active=document.activeElement;
  while(active?.shadowRoot?.activeElement)active=active.shadowRoot.activeElement;
  trigger.current=active;
  setImg({src,alt:alt||""});
 },[]);
 const close=useCallback(()=>setImg(null),[]);
 useEffect(()=>{
  if(!img)return;
  const node=dialog.current,previousOverflow=document.body.style.overflow;
  document.body.style.overflow="hidden";
  const key=e=>{
   if(e.key==="Escape"){e.preventDefault();close();}
   if(e.key==="Tab"){e.preventDefault();closeButton.current?.focus();}
  };
  document.addEventListener("keydown",key);
  closeButton.current?.focus();
  return()=>{document.removeEventListener("keydown",key);document.body.style.overflow=previousOverflow;if(trigger.current?.isConnected)trigger.current.focus({preventScroll:true});};
 },[img,close]);
 return <LightboxCtx.Provider value={{open,close}}>{children}{img&&<div ref={dialog} className="lightbox" onClick={close} role="dialog" aria-modal="true" aria-label="Project image preview"><button ref={closeButton} className="lightbox__close" onClick={close} aria-label="Close image preview">✕</button><img className="lightbox__img" src={img.src} alt={img.alt} onClick={e=>e.stopPropagation()}/></div>}</LightboxCtx.Provider>;
}
export function useLightbox(){return useContext(LightboxCtx)||{open:()=>{},close:()=>{}};}
