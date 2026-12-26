/* eslint-disable @next/next/no-img-element -- Art-directed static WebP sources use native picture. */
import { getImageProps } from 'next/image';
import type { RefObject } from 'react';
import { useEffect, useRef, useState } from 'react';
import { NavigationArrow } from '@phosphor-icons/react/dist/csr/NavigationArrow';
const road='/scenes/sithonia.webp', portrait='/scenes/sithonia-portrait.webp', overhead='/scenes/sithonia-aerial.webp';
const portraitSet = getImageProps({
  src: portrait, alt: '', fill: true, sizes: '100vw', quality: 75,
}).props.srcSet;
// Centerline in the aerial artwork's own pixel space. These are illustration
// coordinates only. Nothing here requests or simulates a visitor's GPS.
const controls = [
  [650,1040],[708,992],[768,954],[858,906],[920,868],[967,828],
  [998,786],[1015,741],[1020,692],[1012,644],[992,594],[963,553],
  [920,515],[855,471],[800,434],[772,401],[758,368],[757,335],
  [768,297],[793,261],[831,229],[889,195],[948,156],[983,116],
  [1000,77],[1005,37],[1003,0],[998,-55],
];

// Sample a smooth spline by distance so the group keeps its spacing through bends.
function sampleRoad() {
  const track: {x:number;y:number;distance:number;angle:number}[] = [];
  let distance = 0;
  for (let i=1; i < controls.length-2; i++) {
    for(let n=0; n<30; n++){
      const t=n/30;
      const [x,y]=[0,1].map(dim=>{
        const a=controls[i-1][dim], b=controls[i][dim], c=controls[i+1][dim], d=controls[i+2][dim];
        return b + .5*t*((c-a)+t*((2*a-5*b+4*c-d)+t*(3*b-3*c+d-a)));
      });
      const p=track.at(-1);
      if (p) distance += Math.hypot(x-p.x,y-p.y);
      track.push({x,y,distance,angle:p?Math.atan2(y-p.y,x-p.x)*180/Math.PI+135:100});
    }
  }
  return track;
}
const track=sampleRoad();
function point(fraction:number) {
  const d=track[track.length-1].distance*fraction;
  let left=0, right=track.length-1;
  while (left+1<right) {
    const mid=(left+right)>>1;
    if(track[mid].distance<d) left=mid; else right=mid;
  }
  const a=track[left], b=track[right], part=(d-a.distance)/(b.distance-a.distance);
  return {x:a.x+(b.x-a.x)*part, y:a.y+(b.y-a.y)*part, angle:b.angle};
}

const clamp=(n:number)=>Math.min(1,Math.max(0,n));
const ease=(n:number)=>{const f=clamp(n);return f*f*(3-2*f)};

export function useCamera(scene:RefObject<HTMLDivElement | null>, reduce:boolean) {
  useEffect(()=>{
    const el=scene.current!;
    let raf=0, timeline:number|null=null;
    const update=()=>{
      raf=0;
      const h=el.offsetHeight/2;
      if (!h) return;
      const ratio=-el.getBoundingClientRect().top/h;
      const u=clamp(ratio);
      if (timeline===u) return;
      timeline=u;
      const dissolve=ease((u-.17)/.51);
      const zoom=reduce?0:ease(u/.84);
      const vars={
        '--reveal':dissolve,
        '--pull':1 + (1-zoom)*(reduce?0:1.04),
        '--road-scale':1+zoom*.18,
        '--bank': (reduce?0:(1-zoom)*-6)+'deg',
        '--copy-shift': (reduce?0:clamp(u*2.7)*11)+'vh',
        '--copy-fade': 1-ease((u-.04)/.28),
        '--intro-fade':1-ease((u-.03)/.21),
        '--demo-fade':ease((u-.45)/.42)
      };
      for (const [k,v] of Object.entries(vars)) el.style.setProperty(k,String(v));
    };
    const schedule=()=>{if(!raf)raf=requestAnimationFrame(update)};
    const ro=new ResizeObserver(()=>{timeline=null;schedule()});
    ro.observe(el);
    update();
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule);
    return ()=>{window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);ro.disconnect();cancelAnimationFrame(raf)};
  },[scene,reduce]);
}

function Route({playing,you}:{playing:boolean;you:string}) {
  const scene=useRef<HTMLDivElement>(null);
  const position=useRef(.51);
  useEffect(()=>{
    const parent=scene.current!;
    const markers=[...parent.querySelectorAll<HTMLElement>('.driver')];
    let last=0,id=0,w=parent.clientWidth,h=parent.clientHeight,onScreen=false;
    let crop=0;
    const measure=()=>{
      w=parent.clientWidth;h=parent.clientHeight;
      crop=Math.max(0, (h-parent.parentElement!.clientHeight)/2);
    };
    measure();
    const draw=()=>{
      markers.forEach((element,i)=>{
        const t=(position.current-i*.089+1)%1;
        // Keep the convoy on the visible part of the bend on wide displays.
        const edge=Math.min(.38,crop/Math.max(1,h));
        const {x,y,angle}=point(edge+t*(1-2*edge));
        const heading=(angle-45)*Math.PI/180;
        // A small right offset keeps the convoy inside its lane.
        const px=(x+Math.cos(heading)*10)*w/1586;
        const py=(y+Math.sin(heading)*10)*h/992;
        element.style.transform='translate3d('+px+'px,'+py+'px,0)';
        element.style.opacity=String(Math.min(ease(t/.05),ease((1-t)/.05)));
        element.querySelector('svg')!.style.transform='rotate('+angle+'deg)';
      });
    };
    const tick=(time:number)=>{
      if(last) position.current=(position.current+Math.min(80,time-last)/23500)%1;
      last=time;draw();id=requestAnimationFrame(tick);
    };
    function sync(){
      cancelAnimationFrame(id);last=0;
      if (onScreen && !document.hidden && playing) id=requestAnimationFrame(tick);
    }
    const io=new IntersectionObserver(([entry])=>{onScreen=entry.isIntersecting;sync()});
    io.observe(parent.closest('.journey')?.querySelector('.app-story') ?? parent);
    const res=new ResizeObserver(()=>{measure();draw()});
    res.observe(parent);res.observe(parent.parentElement!);
    document.addEventListener('visibilitychange',sync);draw();
    return ()=>{io.disconnect();res.disconnect();cancelAnimationFrame(id);document.removeEventListener('visibilitychange',sync)};
  },[playing]);
  return <div ref={scene} className="aerial-art">
    <img src={overhead} alt="" decoding="async" fetchPriority="low" />
    {[0,1,2].map(n=><div key={n} className={'driver'+(n===1?' self':'')}>
      <NavigationArrow weight="fill" />
      {n===1 && <span>{you}</span>}
    </div>)}
  </div>
}

export function Overhead({playing,you}:{playing:boolean;you:string}){
  return <div className="backdrop flight" aria-hidden="true"><div className="aerial"><Route playing={playing} you={you}/></div></div>
}

export function Cinematography({playing, you}:{playing:boolean;you:string}){
  const [prepare, setPrepare] = useState(false);
  useEffect(() => {
    function reveal() { setPrepare(true); }
    const timer = window.setTimeout(reveal, 3500);
    if (window.scrollY > 0) requestAnimationFrame(reveal);
    window.addEventListener('scroll', reveal, { once: true, passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', reveal);
    };
  }, []);
  return <div aria-hidden="true" className="backdrop">
    <div className="coast">
      <picture>
        <source media="(max-aspect-ratio: 4/5)" srcSet={portraitSet ?? portrait} sizes="100vw" />
        <img src={road} alt="" draggable="false" fetchPriority="high"/>
      </picture>
    </div>
    <div className="aerial">{prepare && <Route playing={playing} you={you}/>}</div>
  </div>
}
