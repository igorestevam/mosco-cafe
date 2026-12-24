/* Mosco • movimento da vitrine. Coordenadas ópticas da foto de 960 x 540.
   A cena só existe durante a troca. Não lê preços nem controla o pedido. */
window.MoscoTorra = (() => {
  'use strict';
  const beans = new Image();
  const low = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = x => Math.min(1, Math.max(0,x));
  const smooth = x => { x=clamp(x); return x*x*(3-2*x); };
  const part = (x,a,b) => smooth((x-a)/(b-a));
  const rand = (s) => () => ((s = Math.imul(1664525,s)+1013904223>>>0) / 4294967296);
  let cancel = null, serial = 0;
  function prepare(){
    if (low.matches || beans.src) return;
    beans.decoding='async';
    beans.src='img/graos-3d.webp';
    if (beans.decode) beans.decode().catch(()=>{});
  }
  function stop(){ if (cancel) cancel(); }
  if (low.addEventListener) low.addEventListener('change',()=>{stop();prepare()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  window.addEventListener('pagehide',stop);
  const node = (type,cls,parent) => {
    const el=document.createElement(type);
    el.className=cls;
    parent.append(el);
    return el;
  };
  // O centro fica encoberto pelo pacote na fotografia. Prolongar a luz
  // das laterais só enquanto o pacote está fora da posição de repouso.
  function background(img, mount) {
    const bg=node('canvas','roast-bg',mount);
    bg.width=960; bg.height=540;
    const c=bg.getContext('2d');
    c.drawImage(img,0,0,960,540);
    const side=document.createElement('canvas');
    side.width=960;side.height=540;
    const d=side.getContext('2d');
    function mask(stops) {
      const a=d.createLinearGradient(0,0,960,0);
      for(const [x,v] of stops) a.addColorStop(x/960,'rgba(0,0,0,'+v+')');
      d.globalCompositeOperation='destination-in';
      d.fillStyle=a;d.fillRect(0,0,960,540);
      d.globalCompositeOperation='source-over';
    }
    d.drawImage(bg,262,0,111,540,262,0,530,540);
    mask([[390,1],[520,.76],[672,.22],[785,0]]);
    d.globalCompositeOperation='destination-over';
    d.drawImage(bg,790,0,100,540,385,0,505,540);
    mask([[277,0],[372,1],[792,1],[889,0]]);
    c.drawImage(side,0,0);
    return bg;
  }
  function packageLayer(source, img, host, idx) {
    const holder=node('div','roast-bag',host);
    const face=node('div','roast-face',holder);
    face.style.backgroundImage='url("'+(img.currentSrc || img.src)+'")';
    face.style.setProperty('--patch',source.style.getPropertyValue('--patch'));
    face.style.setProperty('--label',source.style.getPropertyValue('--label'));
    const label=source.querySelector('b').cloneNode(true);
    face.append(label);
    // Limite da silhueta, com recuo entre o lacre e o corpo.
    const edge=idx===0?48.95:48.84;
    face.style.clipPath='polygon('+edge+'% 16%,69.95% 16%,69.95% 18.9%,69.7% 19.5%,70% 20.3%,70.99% 69%,70.74% 82%,70.17% 84.8%,49.15% 84.8%,48.67% 83%,48.61% 66%,48.86% 20.2%,49.21% 19.7%,'+edge+'% 18.9%)';
    if(idx===1){
      holder.classList.add('has-fold');
      holder.style.setProperty('--bag-art',face.style.backgroundImage);
    }
    if(idx===1) face.style.clipPath='polygon(48.9% 16%,69.9% 16%,70% 20%,70.9% 68%,70.8% 74.5%,69.3% 74.8%,68.4% 75.2%,69.25% 79%,68.6% 83%,68.6% 84.8%,49.1% 84.8%,48.6% 75%,48.8% 20%)';
    const shade=node('span','roast-shade',face);
    const shadow=node('span','roast-contact',host);
    return (x,y,ry,rz,dist,opacity,press=0)=>{
      holder.style.opacity=opacity;
      holder.style.transform='perspective(1050px) translate('+x/9.6+'%,'+y/5.4+'%) rotateZ('+rz+'deg) rotateY('+ry+'deg) scale('+(dist+press*.24)+','+(dist-press)+')';
      shade.style.opacity=Math.min(.78,Math.abs(ry)/40);
      shade.style.transform='translateX('+ry*.24+'%)';
      shadow.style.opacity=opacity*Math.max(.09,1+y/130);
      shadow.style.transform='translateX('+x/2.8+'%) scale('+(1-y/430)+', '+(1-y/80)+')';
    };
  }

  // Duas rotações de 32 vistas, renderizadas em 3D. Voo balístico em segundos.
  function shower(host,seed,dir){
    const rng=rand(seed);
    const surface=node('canvas','roast-beans',host);
    const w=Math.min(1740,Math.max(720,Math.ceil(host.clientWidth*devicePixelRatio)));
    surface.width=w;surface.height=Math.round(w*9/16);
    const ctx=surface.getContext('2d');
    ctx.scale(w/960,surface.height/540);
    const particles=[];
    const center=573;
    const count=innerWidth<=900 ? 22 : 26;
    for(let j=0;j<count;j++){
      const land=j<6, close=j>=count-3;
      const sign=(j%2?-1:1)*dir;
      const size=land ? 27+rng()*11 : close ? 68+rng()*54 : 21+rng()*36;
      const x=land ? center+sign*(67+rng()*70)
                   : center+sign*(28+rng()*(close?157:169));
      const start=land ? .035+rng()*.33 : .003+rng()*.41;
      const duration=land ? .49+rng()*.11 : close ? .36+rng()*.15 : .46+rng()*.25;
      const floor=land ? 462+rng()*20 : 580+size;
      const y0=-size*.78-32;
      const v=110+240*rng(), g=2*(floor-y0-v*duration)/(duration*duration);
      particles.push({land,close,size,x,start,duration,floor,y0,v,g,sign,
        drift:sign*(35+105*rng()),phase:rng()*32,spin:(rng()>.5?1:-1)*(20+27*rng()),
        tilt:6.28*rng(), roll:(rng()-.5)*8,axis:rng()<.44?32:0,
        e:.19+rng()*.14, shade:.9+.1*rng()});
    }
    particles.sort((a,b)=>a.size-b.size);
    let soft=null;
    function sprite(p,x,y,t,speed,opacity,rest){
      if(!opacity)return;
      const turn=p.phase+t*p.spin;
      const f=p.axis+((Math.round(turn)%32+32)%32);
      const r=p.size;
      ctx.save();ctx.translate(x,y);
      const angle=p.tilt+t*p.roll;
      const end=Math.round((angle-Math.PI/2)/Math.PI)*Math.PI+Math.PI/2;
      ctx.rotate(angle+(end-angle)*rest);
      const source=p.close ? soft : beans,unit=source.width/8;
      const blur=Math.min(.25*r,Math.abs(speed)*.0045);
      const samples=blur>5?3:1;
      for(let n=0;n<samples;n++){
        const delta=(n-(samples-1)/2)*blur*.48;
        ctx.globalAlpha=opacity*p.shade*(samples===1?1:n===1?.87:.18);
        ctx.drawImage(source,(f%8)*unit,Math.floor(f/8)*unit,unit,unit,
          -r/2+Math.sin(angle)*delta,-r/2+Math.cos(angle)*delta,r,r);
      }
      ctx.restore();
    }
    return time=>{
      if(!beans.naturalWidth)return;
      if(!soft){
        soft=document.createElement('canvas');soft.width=soft.height=272;
        const b=soft.getContext('2d');b.imageSmoothingQuality='high';
        if('filter' in b)b.filter='blur(0.85px)';
        b.drawImage(beans,0,0,272,272);
      }
      ctx.clearRect(0,0,960,540);
      for(const p of particles){
        const t=time-p.start;if(t<0)continue;
        const after=t-p.duration;
        if(!p.land && after>0)continue;
        let x=p.x+p.drift*Math.min(after,0),y=p.y0+p.v*t+.5*p.g*t*t,vy=p.v+p.g*t;
        let alpha=1,turnTime=t,rest=0;
        if(p.land){
          if(after>=0){
            let v=(p.v+p.g*p.duration)*p.e, a=after;
            for(let n=0;n<3 && a>2*v/p.g;n++){a-=2*v/p.g;v*=.32}
            y=p.floor-Math.max(0,v*a-.5*p.g*a*a);
            vy=a>2*v/p.g?0:p.g*a-v;
            x+=p.drift*.62*(1-Math.exp(-5*after))/5;
            turnTime=p.duration+.103*(1-Math.exp(-7*after));
            rest=part(after,0,.29);
            alpha=1-part(time,1.13,1.56);
          }
          const h=Math.max(0,p.floor-y);
          if(h<140){
            ctx.save();
            ctx.translate(x+h*.35+5,p.floor+p.size*.28);ctx.scale(1,.21);
            const r=p.size*(.89+h/80);
            const grd=ctx.createRadialGradient(0,0,0,0,0,r);
            grd.addColorStop(0,'rgba(24,8,1,.92)');grd.addColorStop(1,'rgba(22,7,1,0)');
            ctx.fillStyle=grd;ctx.globalAlpha=alpha/(1+h*.095);ctx.fillRect(-r,-r,r*2,r*2);
            ctx.restore();
          }
        }
        if(y < -p.size*.6 || y>540+p.size*.7)continue;
        sprite(p,x,y,turnTime,vy,alpha,rest);
      }
    };
  }

  function play({from,to,index,prior,dir,hero,blends,clear}) {
    const newImg=to.querySelector('img'),oldImg=from?.querySelector('img');
    if(low.matches || !newImg.naturalWidth || document.hidden){
      clear(); return;
    }
    const host=node('div','roast-stage',to);
    const delayed=!oldImg?.naturalWidth;
    const start=performance.now()-(delayed?180:0);
    if(delayed)prior=index;
    let ticket=0,done=false;
    const oldTone=blends[prior], tone=blends[index];
    const rgb=hex=>hex.slice(1).match(/../g).map(v=>parseInt(v,16));
    const a=rgb(oldTone.base),b=rgb(tone.base);
    const zoom=[1,.962,1.035,.975,1.012];
    const type=hero.querySelectorAll('.kicker,h1,#notes');
    function lighting(f) {
      const values=a.map((v,i)=>Math.round(v*(1-f)+b[i]*f));
      const fg=f<.49 ? oldTone:tone;
      hero.style.setProperty('--base','rgb('+values.join(',')+')');
      hero.style.setProperty('--ink',fg.ink);
      hero.style.setProperty('--glow',fg.glow);
      to.style.scale=zoom[prior]+(zoom[index]-zoom[prior])*f;
    }
    function restore(){
      for(const key of ['base','ink','glow'])hero.style.setProperty('--'+key,tone[key]);
      to.style.removeProperty('scale');
      for(const el of type){el.style.removeProperty('opacity');el.style.removeProperty('transform')}
    }
    const finish=()=>{
      if(done)return;
      done=true;cancelAnimationFrame(ticket);restore();
      host.remove();to.classList.remove('roast-live');clear();
      if(cancel===finish)cancel=null;
    };
    cancel=finish;
    try {
      const oldPlate=background(delayed?newImg:oldImg,host),newPlate=background(newImg,host);
      const bounds=node('div','roast-bounds',host);
      const leave=delayed ? ()=>{} : packageLayer(from,oldImg,bounds,prior);
      const arrive=packageLayer(to,newImg,bounds,index);
      const rain=shower(host,563+(++serial)*811+index*283,dir);
      const oldShot=node('div','roast-origin',host);
      if(!delayed){
      oldShot.style.backgroundImage='url("'+(oldImg.currentSrc||oldImg.src)+'")';
      oldShot.style.setProperty('--patch',from.style.getPropertyValue('--patch'));
      oldShot.style.setProperty('--label',from.style.getPropertyValue('--label'));
      oldShot.append(from.querySelector('b').cloneNode(true));
      }
      to.classList.add('roast-live');
      // O quadro anterior tem outra escala e apareceria como uma faixa nas bordas.
      if(from)from.style.visibility='hidden';
      const drift=[.95,1.13,.86,1.07,.96][index];
      const landing=[.78,.81,.765,.79,.77][index];
      const draw=now=>{
        const t=Math.max(0,(now-start)/1000);
        if(t>=1.56 || low.matches || !to.isConnected){finish();return}
        oldShot.style.opacity=1-part(t,.018,.16);
        const light=part(t,.09,.52);
        if(t<.72){
          lighting(light);
          type.forEach((el,n)=>{
            const r=part(t,.07+.035*n,.49+.045*n);
            el.style.opacity=.4+.6*r;
            el.style.transform='translateY('+((1-r)*12)+'px)';
          });
        }else if(to.style.scale)restore();
        oldPlate.style.opacity=t<.52 ? 1 : 0;
        newPlate.style.opacity=light*(1-part(t,landing+.052,landing+.18));
        const away=clamp(t/.49);
        const step=away*away;
        leave(-dir*step*239,-step*113,dir*step*62,-dir*step*12,1-step*.27,1-part(t,.18,.38));
        const k=clamp((t-.205)/(landing-.205)), travel=(1-k)**2;
        const d=t-landing;
        const recoil=d>0 ? Math.sin(d*34)*Math.exp(-d*24) : 0;
        const posY=-drift*108*(1-k*k);
        arrive(dir*(innerWidth>900?151:185)*travel*drift,posY,-dir*52*travel,dir*(8.5*travel-1.9*recoil),1-travel*.21,
          part(t,.21,.37)*(1-part(d,.052,.18)),recoil*.045);
        rain(t);
        ticket=requestAnimationFrame(draw);
      };
      draw(start);
    }catch(err){finish()}
  }
  return {play,prepare,stop};
})();
