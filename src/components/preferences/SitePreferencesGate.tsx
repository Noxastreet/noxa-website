"use client";
import {useEffect, useRef, useState} from "react";
import {usePathname} from "next/navigation";
import {X} from "@phosphor-icons/react/dist/csr/X";

function regions(el:boolean) {
  const names=new Intl.DisplayNames([el?"el":"en"],{type:"region",fallback:"none"});
  const list:{code:string;name:string}[]=[];
  for(let i=65;i<91;i++){
    for(let j=65;j<91;j++){
      const code=String.fromCharCode(i,j);
      const name=names.of(code);
      if(name&& !["EU","ZZ","UN","AC","CP","DG","EA","EZ","IC","TA"].includes(code)) list.push({code,name});
    }
  }
  return list.sort((a,b)=>a.name.localeCompare(b.name,el?"el":"en"));
}
export function SitePreferencesGate(){
  const path=usePathname(),el=path==="/el"||path.startsWith("/el/");
  const dialog=useRef<HTMLDialogElement>(null);
  const [selected,select]=useState("GR");
  const [list,setList]=useState<{code:string;name:string}[]>([]);
  useEffect(()=>{
    function show(){
      const cookie=document.cookie.split("; ").find(x=>x.startsWith("noxa_country="))?.split("=")[1];
      const options=regions(el);
      select(options.find(x=>x.code===cookie)?.code??"GR");
      setList(options);
      dialog.current?.showModal();
    }
    window.addEventListener("noxa:preferences",show);
    return ()=>window.removeEventListener("noxa:preferences",show);
  },[el]);
  function save(){
    const flags="; Max-Age=31536000; Path=/; SameSite=Lax; Secure";
    document.cookie="noxa_country="+encodeURIComponent(selected)+flags;
    document.cookie="noxa_cookie_consent=essential-v1"+flags;
    try{localStorage.setItem("noxa_country",selected)}catch{}
    window.dispatchEvent(new CustomEvent("noxa:country-change",{detail:{countryCode:selected}}));
    dialog.current?.close();
  }
  return <div className="nx">
    <dialog ref={dialog} className="sheet nx-pref" aria-labelledby="pref-label">
      <div className="sheet-content">
        <button className="close" type="button" aria-label={el?"Κλείσιμο":"Close"} onClick={()=>dialog.current?.close()}><X size={25}/></button>
        <div className="kicker">NOXA</div>
        <h2 id="pref-label">{el?"Επιλογή χώρας":"Choose country"}</h2>
        <p>{el?"Οι συναντήσεις μας ξεκινούν από την Ελλάδα. Αν δεν υπάρχουν εκδηλώσεις στη χώρα σου, θα βλέπεις τις ελληνικές.":"Our calendar starts in Greece. If your country has no events, we’ll show the Greek calendar."}</p>
        <select aria-labelledby="pref-label" value={selected} onChange={e=>select(e.target.value)}>{list.map(x=><option key={x.code} value={x.code}>{x.name}</option>)}</select>
        <p>{el?"Με την αποθήκευση χρησιμοποιούνται απαραίτητα cookies και τοπική αποθήκευση για τη χώρα σου.":"Save to remember your country on this device with essential cookies and local storage."} <a className="nx-policy" href="/privacy" target="_blank" rel="noopener">{el?"Απόρρητο":"Privacy"}</a></p>
        <button className="cta" onClick={save}>{el?"Αποθήκευση":"Save preference"}</button>
      </div>
    </dialog>
  </div>
}
