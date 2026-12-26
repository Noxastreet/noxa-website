"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowDown } from "@phosphor-icons/react/dist/csr/ArrowDown";
import { ArrowUpRight } from "@phosphor-icons/react/dist/csr/ArrowUpRight";
import { ArrowLeft } from "@phosphor-icons/react/dist/csr/ArrowLeft";
import { ArrowRight } from "@phosphor-icons/react/dist/csr/ArrowRight";
import type { Locale } from "@/i18n/landing-copy";
import { Chrome, Footer, Beta, Playback, usePlayback } from "../scenes/Coast";
import { copy, siteLinks } from "../scenes/content";
import { Overhead } from "../scenes/Drive";

const features=[
  {name:"Map", photo:"sithonia", en:["Pick a meeting point.","See where your friends are on the map when they choose to share their location. Agree on a stop before you set off."],el:["Πού θα βρεθούμε;","Δες στον χάρτη ποιοι φίλοι σου μοιράζονται την τοποθεσία τους. Διαλέξτε το σημείο συνάντησης πριν ξεκινήσετε."]},
  {name:"Crew",photo:"gather",en:["Bring your people.","Keep your group, their cars and their bikes together. Find your crew when it’s time to plan another drive."],el:["Η παρέα σου.","Οι φίλοι σου, τα αυτοκίνητα και οι μηχανές τους σε ένα μέρος. Βρες την παρέα σου και κανονίστε την επόμενη βόλτα."]},
  {name:"Garage",photo:"garage",en:["What do you drive?","Give each car or motorcycle its own place on your profile. Add the details that make it yours."],el:["Τι οδηγείς;","Στο προφίλ σου υπάρχει χώρος για κάθε αυτοκίνητο ή μηχανή σου. Πρόσθεσε τις λεπτομέρειες που τα κάνουν ξεχωριστά."]},
  {name:"Meets",photo:"port",en:["A place to meet.","Choose a meet, check the time and send the details to the group. You can browse events before installing the app."],el:["Ραντεβού στον δρόμο.","Βρες μια συνάντηση, δες την ώρα και στείλε τις λεπτομέρειες στην παρέα. Μπορείς να δεις τις εκδηλώσεις και από εδώ."]},
];
export function AppMarketingPage({locale}:{locale:Locale}){
  const el=locale==="el", t=copy[locale];
  const {playing,setPlaying}=usePlayback();
  const [index,select]=useState(0);
  const item=features[index];
  const advance=(by:number)=>select(i=>(i+by+features.length)%features.length);
  return <div className={'nx nx-product lang-'+locale}>
    <Chrome locale={locale} path="/app"/>
    <main>
      <section className="app-story nx-road" aria-label={el?"Για τον δρόμο":"Built for the road"}>
        <Overhead playing={playing} you={t.you}/>
        <div className="app-copy">
          <p className="kicker">NOXA Live Drive</p>
          <h1 className="display">{el?"Μαζί σε κάθε":"Together at"}<br/> {el?"στροφή.":"every turn."}</h1>
          <p className="body-copy">{el?"Όταν η παρέα χωρίζεται στη διαδρομή, δες πού βρίσκονται οι υπόλοιποι στον χάρτη. Εσύ αποφασίζεις πότε θα μοιραστείς τη θέση σου.":"A bend in the road can split the group. See your crew’s shared positions on one map and choose when to share yours."}</p>
          <div className="drive-links">
            <a className="cta" href="#beta">{t.join}<ArrowDown weight="bold"/></a>
            <a className="link" href="#tour">{el?"Περιήγηση":"Take the tour"}<ArrowDown/></a>
          </div>
        </div>
        <Playback locale={locale} playing={playing} toggle={()=>setPlaying(v=>!v)}/>
      </section>
      <section className="nx-tour" id="tour" aria-label={t.more}>
        <div className="nx-switch">
          {features.map((f,i)=><button type="button" key={f.name} aria-pressed={i===index} onClick={()=>select(i)}>{f.name}</button>)}
        </div>
        <div className="nx-stage">
          <div className="nx-window"><Image unoptimized key={item.photo} src={'/scenes/'+item.photo+'.webp'} fill alt=""/></div>
          <div className="nx-words" aria-live="polite">
            <div key={item.name} className="nx-take">
              <h2>{item[locale][0]}</h2><p>{item[locale][1]}</p>
              {item.name==="Meets" && <a className="link" href={siteLinks(locale).meets}>{t.find} <ArrowUpRight/></a>}
            </div>
            <div className="nx-arrows"><button aria-label={el?'Προηγούμενο':'Previous'} onClick={()=>advance(-1)}><ArrowLeft/></button><button aria-label={el?'Επόμενο':'Next'} onClick={()=>advance(1)}><ArrowRight/></button></div>
          </div>
        </div>
      </section>
      <section id="beta" className="nx-beta">
        <div className="nx-words"><p className="kicker">NOXA · iOS &amp; Android</p>
        <h2>{el?"Έλα στην παρέα.":"Join the crew."}</h2>
        <p>{el?"Διάλεξε το κινητό σου για να ξεκινήσεις. Το NOXA είναι διαθέσιμο για iPhone. Το Android παραμένει σε κλειστή δοκιμή.":"Choose your phone to get started. NOXA is available for iPhone. Android remains in closed beta."}</p></div>
        <div className="nx-beta-box"><Beta t={t}/></div>
      </section>
    </main>
    <Footer locale={locale}/>
  </div>
}
