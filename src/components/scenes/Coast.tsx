"use client";
import type { ReactNode, ComponentProps } from 'react';
import type { Locale } from '@/i18n/landing-copy';
import { NoxaLogo } from '@/components/brand/NoxaLogo';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { ArrowUpRight } from '@phosphor-icons/react/dist/csr/ArrowUpRight';
import { ArrowRight } from '@phosphor-icons/react/dist/csr/ArrowRight';
import { ArrowUp } from '@phosphor-icons/react/dist/csr/ArrowUp';
import { WaveSine } from '@phosphor-icons/react/dist/csr/WaveSine';
import { List } from '@phosphor-icons/react/dist/csr/List';
import { X } from '@phosphor-icons/react/dist/csr/X';
import { Play } from '@phosphor-icons/react/dist/csr/Play';
import { Pause } from '@phosphor-icons/react/dist/csr/Pause';
import { CopySimple } from '@phosphor-icons/react/dist/csr/CopySimple';
import { Check } from '@phosphor-icons/react/dist/csr/Check';
import { AppleLogo } from '@phosphor-icons/react/dist/csr/AppleLogo';
import { AndroidLogo } from '@phosphor-icons/react/dist/csr/AndroidLogo';
import { Cinematography, useCamera } from './Drive';
import { copy, siteLinks, support, testflight, playLinks } from './content';

const reel='/media/noxa-hero-720p.mp4', poster='/scenes/meet.webp';
type Labels=typeof copy.en;
type Links=ReturnType<typeof siteLinks>;
type Panel='menu'|'beta'|'cinema'|null;
type Open=(name:Panel)=>void;
const arrow = <ArrowUpRight weight="bold" aria-hidden="true"/>;
const right = <ArrowRight weight="bold" aria-hidden="true"/>;

function Out({href,children,className='link', ...props}:ComponentProps<'a'>) {
  return <a className={className} href={href} {...(href?.startsWith('https:')?{target:'_blank', rel:'noopener noreferrer'}:{})} {...props}>{children}</a>
}
function Brand({locale}:{locale:Locale}) {
  return <a className="brand" href={locale==='el'?'/el':'/'} aria-label={copy[locale].home}><NoxaLogo/></a>
}
export function Chrome({locale,path='',legal=false}:{locale:Locale;path?:string;legal?:boolean}) {
  const [dialog,open]=useState<Panel>(null);
  const close=()=>open(null);
  const pathname=usePathname();
  const t=copy[locale], urls=siteLinks(locale);
  const head=useRef<HTMLElement>(null);
  useEffect(()=>{
    const nav=head.current!;
    const compact=()=>nav.classList.toggle('compact',legal || window.scrollY>56);
    const mq=window.matchMedia('(min-width:801px)');
    const resize=()=>{if(mq.matches)open(x=>x==='menu'?null:x)};
    compact();
    window.addEventListener('scroll',compact,{passive:true});
    mq.addEventListener('change',resize);
    return ()=>{window.removeEventListener('scroll',compact);mq.removeEventListener('change',resize)};
  },[legal,pathname]);
  const links=<>{[[urls.meets,t.meets],[urls.app,t.app],[urls.organizers,t.org]].map(([href,name])=>
    <a key={href} href={href} aria-current={pathname===href?'page':undefined} onClick={close}>{name}</a>)}</>;
  function preserveFilters(e:React.MouseEvent<HTMLAnchorElement>){
    e.currentTarget.search=window.location.search;
    e.currentTarget.hash=window.location.hash;
  }
  return <div className="nx">
    <header className="nx-head" ref={head}>
      <Brand locale={locale}/>
      <nav className="desktop-nav" aria-label={t.nav}>{links}</nav>
      {legal?<Link href="/" className="doc-home">Back to NOXA {right}</Link>:<div className="language" role="group" aria-label={t.lang}>
        <a aria-current={locale==='en'?'page':undefined} aria-label="EN — English" lang="en" href={path||'/'} onClick={preserveFilters}>EN</a>
        <span aria-hidden="true">/</span>
        <a aria-current={locale==='el'?'page':undefined} aria-label="EL — Greek" lang="el" href={'/el'+path} onClick={preserveFilters}>EL</a>
      </div>}
      <button className="menu-toggle" onClick={()=>open('menu')} aria-label={t.menu} aria-haspopup="dialog" aria-expanded={dialog==='menu'}><List size={29}/></button>
    </header>
    {dialog==='menu' && <Sheet type="menu" title={t.menu} close={close} t={t}>
      <nav className="mobile-nav" aria-label={t.nav}>{links}<a href={urls.submit}>{t.add}</a></nav>
      <button className="cta" onClick={()=>open('beta')}>{t.join}{arrow}</button>
    </Sheet>}
    {dialog==='beta' && <BetaSheet locale={locale} close={close}/>}
  </div>
}
function Sheet({type, title, close, t, children}:{type:string;title:string;close:()=>void;t:Labels;children:ReactNode}){
  const element=useRef<HTMLDialogElement>(null);
  useEffect(()=>{
    const dialog=element.current!;
    const previous=document.activeElement;
    dialog.showModal();
    const previousScroll=document.documentElement.style.overflow;
    document.documentElement.style.overflow='hidden';
    return ()=>{
      dialog.close();document.documentElement.style.overflow=previousScroll;
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus({preventScroll:true});
    };
  },[]);
  return <dialog aria-label={title} ref={element} className={'sheet '+type}
    onCancel={e=>{ e.preventDefault(); close() }}
    onClick={e=>{if(e.target===e.currentTarget)close()}}>
    <div className="sheet-content">
      <button className="close" aria-label={t.close} onClick={close}><X size={25}/></button>
      {children}
    </div>
  </dialog>
}

export function Beta({t}:{t:Labels}){
  const [choice,setAndroid]=useState<boolean|null>(null);
  const detected=useSyncExternalStore(()=>()=>{},()=>/Android/i.test(navigator.userAgent),()=>false);
  const android=choice??detected;
  const [notice,setNotice]=useState('');
  useEffect(()=>{
    if(!notice) return;
    const timer=setTimeout(()=>setNotice(''),3200);
    return ()=>clearTimeout(timer);
  },[notice]);
  async function copyAddress(){
    try {await navigator.clipboard.writeText(support);setNotice(t.copied)}
    catch {setNotice(t.manual)}
  }
  const email='mailto:'+support+'?subject='+encodeURIComponent('NOXA — iPhone beta')+'&body='+encodeURIComponent(t.mailBody);
  return <>
    <div className="kicker">{t.access}</div>
    <h2>{t.betaTitle}</h2>
    <div className="device" role="group" aria-label={t.device}>
      <button aria-pressed={!android} onClick={()=>setAndroid(false)}><AppleLogo weight="fill" /> iPhone</button>
      <button aria-pressed={android} onClick={()=>setAndroid(true)}><AndroidLogo weight="fill" /> Android</button>
    </div>
    <div className="steps" key={android?'android':'iphone'}>
      {android ? <>
        <p>{t.androidHint}</p>
        <ol>{playLinks.map((href,i)=>
          <li key={href}><Out href={href}><span>{t.androidSteps[i]}</span>{arrow}</Out></li>
        )}</ol>
      </> : <>
        <p>{t.iosHint}</p>
        <a className="cta" href={email}>{t.request}{arrow}</a>
        <div className="copy-address">
          <span>{support}</span>
          <button onClick={copyAddress} title={t.copyMail} aria-label={t.copyMail}>{notice===t.copied?<Check />:<CopySimple />}</button>
        </div>
        <small aria-live="polite" className="notice">{notice}</small>
        <Out className="link testflight" href={testflight}>{t.installApple}{arrow}</Out>
      </>}
    </div>
  </>
}

function Events({t,urls,open}:{t:Labels;urls:Links;open:Open}){
  const [near, setNear] = useState(false);
  const target = useRef<HTMLElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNear(true);
        observer.disconnect();
      }
    }, { rootMargin: '400px' });
    if (target.current) observer.observe(target.current);
    return () => observer.disconnect();
  }, []);
  return <section ref={target} id="meets" className="meets" aria-labelledby="meets-title">
    <div className="story-grid">
      <button className="reel" onClick={()=>open('cinema')} aria-label={t.playFilm}>
        {near && <Image src={poster} sizes="(max-width: 680px) 92vw, 512px" loading="lazy" decoding="async" alt={t.movieAlt} width="512" height="908"/>}
        <span className="watch-label"><Play weight="fill"/>{t.playFilm}</span>
      </button>
      <div className="meets-copy">
        <p className="kicker">NOXA Meets</p>
        <h2 className="display" id="meets-title">{t.eventTitle[0]}<br/>{t.eventTitle[1]}</h2>
        <p className="body-copy">{t.eventText}</p>
        <div className="meet-acts">
          <Out href={urls.meets} className="cta">{t.find}{arrow}</Out>
          <a className="link" href={urls.submit}>{t.add}{right}</a>
        </div>
      </div>
    </div>
  </section>
}


export function BetaSheet({locale,close}:{locale:Locale;close:()=>void}){
  const t=copy[locale];
  return <Sheet type="beta" title={t.betaTitle} t={t} close={close}><Beta t={t}/></Sheet>
}
export function Footer({locale}:{locale:Locale}){
  const t=copy[locale], urls=siteLinks(locale);
  const [active,setActive]=useState(false);
  return <div className="nx">
    <footer className="nx-foot">
      <Brand locale={locale}/>
      <nav className="legal" aria-label={t.nav}>
        <button onClick={()=>setActive(true)}>{t.join}</button>
        <a href={urls.submit}>{t.add}</a>
        <Link href="/support">{locale==='el'?'Υποστήριξη':'Support'}</Link>
        <a href={urls.privacy}>{t.privacy}</a>
        <a href={urls.terms}>{t.terms}</a>
      </nav>
      <button onClick={()=>window.scrollTo({top:0})} className="up" aria-label={t.up}><ArrowUp size={23}/></button>
      <div className="credits"><span>© 2026 NOXA · S. KARAKETIDIS</span><button onClick={()=>window.dispatchEvent(new Event('noxa:preferences'))}>{locale==='el'?'Χώρα και cookies':'Country & cookies'}</button><Link href="/delete-account">{locale==='el'?'Διαγραφή λογαριασμού':'Delete account'}</Link></div>
    </footer>
    {active&&<BetaSheet locale={locale} close={()=>setActive(false)}/>}
  </div>
}
export function usePlayback(){
  const [reduced,setReduced]=useState(false),[playing,setPlaying]=useState(false);
  useEffect(()=>{
    const mq=window.matchMedia('(prefers-reduced-motion: reduce)');
    const change=()=>{setReduced(mq.matches);setPlaying(!mq.matches)};
    change();mq.addEventListener('change',change);
    return ()=>mq.removeEventListener('change',change);
  },[]);
  return {reduced,playing,setPlaying};
}
export function Playback({locale,playing,toggle}:{locale:Locale;playing:boolean;toggle:()=>void}){
  const t=copy[locale];
  return <button className="play-toggle" onClick={toggle} aria-label={(playing?t.pause:t.watch)+' · '+t.demo}>
    {playing?<Pause weight="fill"/>:<Play weight="fill"/>}<span>{t.demo}</span>
  </button>
}
export function Coast({locale,children}:{locale:Locale;children:ReactNode}){
  const t=copy[locale],urls=siteLinks(locale);
  const [dialog,open]=useState<Panel>(null);
  const close=()=>open(null);
  const {playing,setPlaying,reduced}=usePlayback();
  const scene=useRef<HTMLDivElement>(null);
  useCamera(scene,reduced);
  useEffect(()=>{
    const io=new IntersectionObserver(([entry])=>{if(entry.isIntersecting)entry.target.classList.add('visible')},{threshold:.08});
    io.observe(document.getElementById('meets')!);
    return ()=>io.disconnect();
  },[]);
  return <div id="top" className={'nx page lang-'+locale}>
    <a className="skip" href="#intro">{t.skip}</a>
    <Chrome locale={locale}/>

    <main>
      <div className="journey" ref={scene}>
        <Cinematography playing={playing && !dialog} you={t.you}/>
        <section className="hero" id="intro" aria-labelledby="hero-heading">
          <div className="center-lockup">
            <div className="headline-in" key={locale}>
              <h1 id="hero-heading">{t.heading.map((txt,i)=><span key={i}>{i?' ':''}{txt}</span>)}</h1>
              <p>{t.tagline}</p>
            </div>
          </div>
          <div className="hero-acts">
            <a className="place" href="#app" aria-label={t.locationHint}><WaveSine weight="thin"/><span>{t.place}</span></a>
            <button className="cta cta-main" onClick={()=>open('beta')} aria-haspopup="dialog">{t.join}{arrow}</button>
            <a className="events-link" href={urls.meets}>{t.find}{right}</a>
          </div>
        </section>
        <section className="app-story" id="app" aria-labelledby="drive-title">
          <div className="app-copy">
            <p className="kicker">NOXA Live Drive</p>
            <h2 className="display" id="drive-title">{t.driveTitle[0]}{" "}<br/>{t.driveTitle[1]}</h2>
            <p className="body-copy">{t.driveText}</p>
            <div className="drive-links">
              <button className="cta" onClick={()=>open('beta')}>{t.join}{arrow}</button>
              <Out href={urls.app}>{t.more}{right}</Out>
            </div>
          </div>
          <Playback locale={locale} playing={playing} toggle={()=>setPlaying(v=>!v)}/>
        </section>
      </div>
      <Events t={t} urls={urls} open={open}/>
    </main>

    <div className="nx-week">{children}</div>
    <Footer locale={locale}/>
    {dialog==='beta'&&<BetaSheet locale={locale} close={close}/>}
    {dialog==='cinema' && <Sheet type="cinema" title={t.film} t={t} close={close}>
      <video src={reel} poster={poster} controls playsInline autoPlay aria-label={t.film}>{t.videoFallback}</video>
    </Sheet>}
  </div>
}
