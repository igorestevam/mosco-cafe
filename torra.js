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
  // Reconstrói só as áreas atrás do pacote e dos ingredientes, com bordas suaves.
  function background(img, mount) {
    const bg=node('canvas','roast-bg',mount);
    bg.width=960; bg.height=540;
    const c=bg.getContext('2d');
    c.drawImage(img,0,0,960,540);
    const sample=document.createElement("canvas");
    sample.width=960;sample.height=540;
    sample.getContext("2d").drawImage(bg,0,0);
    const patch=document.createElement('canvas');
    patch.width=960;patch.height=540;
    const d=patch.getContext('2d');
    function feather(axis,stops) {
      const a=d.createLinearGradient(0,0,axis==='x'?960:0,axis==='y'?540:0);
      for(const [x,v] of stops) a.addColorStop(x/(axis==='x'?960:540),'rgba(0,0,0,'+v+')');
      d.globalCompositeOperation='destination-in';
      d.fillStyle=a; d.fillRect(0,0,960,540);
      d.globalCompositeOperation='source-over';
    }
    function fill(l,r,y,h,margin) {
      const x=l-margin, width=r-l+2*margin;
      d.clearRect(0,0,960,540);
      d.drawImage(sample,x-5,y,
        margin,h,x,y,width,h);
      feather('x',[[x,1],[l,1],[l+(r-l)*.51,.44],[r,0]]);
      d.globalCompositeOperation='destination-over';
      d.drawImage(sample,r+2,y,
        margin,h,x,y,width,h);
      feather('x',[[x,0],[l,1],[r,1],[r+margin,0]]);
    }
    fill(462,685,43,395,44);
    feather('y',[[43,0],[81,1],[385,1],[436,0]]);
    c.drawImage(patch,0,0);
    fill(371,788,345,181,58);
    feather('y',[[345,0],[377,1],[498,1],[526,0]]);
    c.drawImage(patch,0,0);
    return bg;
  }
  // Coordenadas nas próprias fotos, normalizadas para 960 x 540. Cada recorte
  // inclui o ponto de contato, deslocamento inicial e tempo de chegada.
  const pile = [
    [457,478, -48,20, -7,.29,.77,
      'M405 472Q405 465 414 464Q401 460 407 456L419 455Q407 449 413 442Q419 435 439 437Q447 439 441 448Q463 445 464 452L463 457Q473 456 480 461Q496 458 506 465L508 470Q507 479 489 478L481 476L461 476Q439 485 435 476Q408 485 405 472Z'],
    [517,474, -42,75, -48,.33,.80,'M505 466Q503 454 519 460Q535 466 528 473Q520 478 505 466Z'],
    [519,492, -46,132,-82,.31,.84,'M503 485C506 472 537 473 536 485C537 497 500 496 503 485Z'],
    [556,491, -32,166,112,.37,.89,'M543 483C543 475 566 473 569 481C569 495 545 495 543 483Z']
  ];
  const single = [663,478,33,108,90,.36,.86,'M651 470C651 460 674 463 675 471C675 482 652 480 651 470Z'];
  const details = [
    [
      [434,475,-94,52,-112,.245,.835,'M405 454C405 414 462 414 463 453Q464 476 439 475Q404 478 405 454Z'],
      [715,455,62,65,80,.31,.76,'M700 445C701 435 731 443 730 451Q726 460 702 451Z'],
      [688,465,56,96,90,.25,.83,'M673 458C672 448 701 447 704 460Q700 469 673 463Z'],
      [734,471,44,125,95,.34,.87,'M720 465C720 456 746 454 749 464Q744 474 720 469Z'],
      [650,472,51,105,-88,.27,.82,'M636 468C634 459 661 454 664 461Q664 471 636 472Z'],
      [622,486,30,165,110,.32,.88,'M608 477C610 468 636 473 637 480Q633 490 609 483Z'],
      [675,486,24,130,-70,.29,.84,'M660 475C660 467 690 472 689 481Q680 489 660 480Z'],
      [712,485,43,161,92,.39,.90,'M697 479C697 469 726 469 726 478Q726 488 697 483Z']
    ],
    [
      [691,466,66,92,32,.26,.82,'M660 465Q660 447 678 436Q661 432 658 408Q669 399 688 405Q688 386 706 380Q721 386 719 412Q735 406 747 422Q737 440 711 442Q706 453 684 457Z'],
      [681,487,61,19,9,.28,.78,'M636 473Q635 467 641 469L641 474L686 457L705 447L707 460L677 486Q654 494 663 478Q639 486 636 473Z'],
      [731,480,77,28,13,.26,.83,'M705 448L726 439L757 445L758 471L734 481L704 474Z'],...pile
    ],
    [
      [725,463,70,100,39,.245,.84,'M674 463Q671 433 705 429Q690 420 690 405Q702 400 715 410Q720 391 740 387Q750 400 738 421Q764 414 780 453Q768 457 748 450L720 446L690 459Z'],
      [706,470,55,31,-20,.24,.78,'M686 466C687 457 718 445 720 456Q718 467 692 471Z'],
      [739,466,64,45,29,.28,.84,'M720 450Q722 439 751 453Q766 464 750 466Q726 463 720 450Z'],
      [660,477,33,92,68,.36,.86,'M648 468C648 460 671 464 673 471Q667 482 648 472Z'],...pile
    ],
    [
      [704,468,94,94,87,.245,.84,'M673 457Q671 444 687 434Q705 427 711 444L717 446Q727 425 709 422Q710 415 720 416C738 415 744 453 721 464Q699 475 685 463Q675 466 673 457Z'],
      single,...pile
    ],
    [
      [702,466,76,45,39,.22,.80,'M679 455Q680 432 692 431Q697 425 713 425Q725 426 725 442L713 456Q687 477 679 455Z'],
      [735,474,80,22,19,.26,.84,'M712 466L716 455L725 451L731 442L746 441L753 443L760 462L750 470L734 474L713 470Z'],
      single,...pile
    ]
  ];

  function accents(host,img,index,incoming) {
    // Apenas os retângulos pequenos são rasterizados. A animação usa transform
    // e opacity, sem ler pixels nem recortar as fotos a cada quadro.
    const items = details[index].map(([x,y,dx,h,angle,start,end,path])=>{
      const r = x===457 ? 63 : Math.abs(angle)>=68 && x!==434 ? 21 : 60;
      const pic=node('canvas','roast-detail',host);
      const left=x-r, top=y-2*r+7, size=r*2;
      const density=img.currentSrc.includes("-1672") ? 1.75 : 1;
      pic.width=pic.height=Math.round(size*density);
      pic.style.cssText='left:'+left/9.6+'%;top:'+top/5.4+'%;width:'+size/9.6+'%;height:'+size/5.4+'%;transform-origin:50% '+(size-7-(x===434?22:r===21?8:19))*100/size+'%';
      const c=pic.getContext('2d');
      c.scale(pic.width/size,pic.height/size);
      c.translate(-left,-top);
      c.clip(new Path2D(path),'evenodd');
      c.drawImage(img,0,0,960,540);
      const shadow=node('span','roast-contact',host);
      const diameter=x===457?145:r===21?35:76;
      shadow.style.cssText='left:'+(x-diameter*.47)/9.6+'%;top:'+(y-7)/5.4+'%;width:'+diameter/9.6+'%;height:2.8%';
      return t=>{
        const u=clamp((t-start)/(end-start));
        const p=incoming ? (1-u)**2 : part(t,.01,.38);
        const alpha=incoming ? part(t,start,start+.245) : 1-part(t,0,.26);
        const lift=incoming ? (1-u*u)**2 : p*.36;
        const tilt=angle*p;
        const offset=dx*p;
        pic.style.opacity=alpha;
        pic.style.transform='translate('+offset*100/size+'%,'+(-h*lift*100/size)+'%) rotate('+tilt+'deg) scale('+(1-p*.13)+')';
        shadow.style.opacity=alpha*.81/(1+h*lift*.16);
        shadow.style.transform='translateX('+offset*100/diameter+'%) scale('+(1+lift*.38)+')';
      };
    });
    return t=>{for(const update of items)update(t)};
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
    face.style.clipPath='polygon('+edge+'% 16%,69.95% 16%,69.95% 18.9%,69.7% 19.5%,70% 20.3%,70.99% 69%,70.74% 82%,70.17% 85.05%,49.15% 85.05%,48.67% 83%,48.61% 66%,48.86% 20.2%,49.21% 19.7%,'+edge+'% 18.9%)';
    if(idx===3)face.style.clipPath=face.style.clipPath.replaceAll(" 16%"," 15.5%");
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
      shade.style.opacity=Math.min(.62,Math.abs(ry)/49);
      shade.style.transform='translateX('+ry*.24+'%)';
      shadow.style.opacity=opacity*.78*Math.max(.08,1+y/65);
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
    const count=innerWidth<=900 ? 16 : 20;
    for(let j=0;j<count;j++){
      const land=j<2, close=j>=count-3;
      const sign=(j%2?-1:1)*dir;
      const size=land ? 27+rng()*11 : close ? 58+rng()*44 : 21+rng()*36;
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
      const samples=blur>5?5:1;
      for(let n=0;n<samples;n++){
        const delta=(n-(samples-1)/2)*blur*.24;
        ctx.globalAlpha=opacity*p.shade*(samples===1?1:n===2?.86:.13);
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
            alpha=1-part(time,.80,1.14);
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
    if(from)from.style.visibility='hidden';
    const delayed=!oldImg?.naturalWidth;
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
      host.remove();clear();
      if(cancel===finish)cancel=null;
    };
    cancel=finish;
    try {
      const oldPlate=delayed ? null : background(oldImg,host);
      const newPlate=background(newImg,host);
      const bounds=node('div','roast-bounds',host);
      const leave=delayed ? ()=>{} : packageLayer(from,oldImg,bounds,prior);
      const out=delayed ? ()=>{} : accents(bounds,oldImg,prior,false);
      const arrive=packageLayer(to,newImg,bounds,index);
      const enter=accents(bounds,newImg,index,true);
      const rain=shower(host,563+(++serial)*811+index*283,dir);
      const oldShot=node('div','roast-origin',host);
      if(!delayed){
        oldShot.style.backgroundImage='url("'+(oldImg.currentSrc||oldImg.src)+'")';
        oldShot.style.setProperty('--patch',from.style.getPropertyValue('--patch'));
        oldShot.style.setProperty('--label',from.style.getPropertyValue('--label'));
        oldShot.append(from.querySelector('b').cloneNode(true));
      }
      const span=innerWidth>900?160:192;
      const start=performance.now();
      const draw=now=>{
        const t=Math.max(0,(now-start)/1000);
        if(t>=1.34 || low.matches || !to.isConnected){finish();return}
        const light=part(t,.07,.525);
        if(t<.65){
          lighting(light);
          type.forEach((el,n)=>{
            const r=part(t,.02+.023*n,.43+.047*n);
            el.style.opacity=.34+.66*r;
            el.style.transform='translateY('+((1-r)*9)+'px)';
          });
        }else if(to.style.scale)restore();

        // A base continua opaca durante o movimento. A fotografia aparece
        // por baixo só quando todos os recortes já estão nas coordenadas finais.
        if(t<=1.29){
          const settle=part(t,.85,1.215);
          newPlate.style.opacity=(delayed?1:light)*(1-settle);
          bounds.style.opacity=1-part(t,.94,1.26);
          if(!delayed){
            oldShot.style.opacity=1-part(t,0,.089);
            oldPlate.style.opacity=t<.56?1:0;
            if(t<.44){
              const v=part(t,0,.46);
              leave(-dir*span*v,-v*39,dir*v*37,-dir*v*7,1-v*.14,1-part(t,.095,.375));
              out(t);
            }else {leave(0,0,0,0,1,0);out(1)}
          }

          // Deslizamento com leve perspectiva. Velocidade e inclinação chegam
          // a zero antes da restituição da textura e das sombras originais.
          const u=clamp((t-.146)/.649);
          const travel=(1-u)**2*(1+.45*u);
          const lift=(1-u*u)**2;
          arrive(dir*span*travel,-57*lift,-dir*36*travel,dir*5.8*travel,
            1-travel*.14,part(t,.15,.365));
          enter(t);
        }else{host.style.opacity=0}
        rain(t);
        ticket=requestAnimationFrame(draw);
      };
      draw(start);
    }catch(err){finish()}
  }
  return {play,prepare,stop};
})();
