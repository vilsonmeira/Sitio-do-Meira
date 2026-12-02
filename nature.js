/* Natureza do Sítio do Meira: cachoeira central e aves voando ao iniciar a caça. */
(()=> {
  const canvas=document.getElementById('game');
  if(!canvas)return;
  const ctx=window.ctx;
  let hunting=false, frame=0, scatterUntil=0;
  const birds=Array.from({length:9},(_,i)=>({x:160+i*73,y:70+(i%4)*20,s:0.7+(i%3)*.22,phase:i*.8}));
  const originalDraw=window.draw;
  function waterfall(){
    ctx.save();
    // Lago e queda d'água no centro da propriedade, entre a casa e os campos.
    ctx.fillStyle='#4b9cbb';ctx.beginPath();ctx.ellipse(490,335,118,42,0,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#397f9c';ctx.beginPath();ctx.ellipse(490,339,96,29,0,0,Math.PI*2);ctx.fill();
    // paredão de pedras e topo da queda
    ctx.fillStyle='#827d69';ctx.beginPath();ctx.moveTo(425,245);ctx.lineTo(445,205);ctx.lineTo(468,218);ctx.lineTo(490,190);ctx.lineTo(518,215);ctx.lineTo(548,202);ctx.lineTo(570,247);ctx.closePath();ctx.fill();
    ctx.fillStyle='#b4aa8e';ctx.beginPath();ctx.moveTo(438,242);ctx.lineTo(456,215);ctx.lineTo(473,226);ctx.lineTo(490,201);ctx.lineTo(513,225);ctx.lineTo(540,215);ctx.lineTo(558,245);ctx.closePath();ctx.fill();
    // água caindo em faixas com movimento
    for(let i=0;i<7;i++){
      const x=454+i*11,offset=(frame*2.8+i*13)%38;
      ctx.strokeStyle=i%2?'#d2f6ff':'#69cce9';ctx.lineWidth=6+(i%3);
      ctx.beginPath();ctx.moveTo(x,240);ctx.bezierCurveTo(x-4,266,x+5,286,x-2,312+offset*.12);ctx.stroke();
    }
    ctx.fillStyle='#d9f8ff';ctx.globalAlpha=.65;
    for(let i=0;i<5;i++){ctx.beginPath();ctx.arc(463+i*14,318+Math.sin(frame*.08+i)*4,3+(i%2),0,Math.PI*2);ctx.fill();}
    ctx.globalAlpha=1;
    ctx.fillStyle='#467e42';for(let i=0;i<8;i++){ctx.beginPath();ctx.arc(415+i*19,245+(i%2)*8,15,0,Math.PI*2);ctx.fill();}
    // Peixes coloridos e ondulações no lago.
    for(let i=0;i<5;i++){const fx=452+((frame*.75+i*37)%76),fy=329+Math.sin(frame*.045+i*1.7)*12+(i%2)*5,dir=i%2===0?1:-1;ctx.save();ctx.translate(fx,fy);ctx.scale(dir,1);ctx.fillStyle=['#f2b84b','#e7eee8','#ef7848','#5ac5b8','#f3d66a'][i];ctx.beginPath();ctx.ellipse(0,0,8,4,0,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.moveTo(-6,0);ctx.lineTo(-12,-5);ctx.lineTo(-12,5);ctx.closePath();ctx.fill();ctx.fillStyle='#183d4b';ctx.beginPath();ctx.arc(4,-1,1,0,Math.PI*2);ctx.fill();ctx.restore();}
    ctx.strokeStyle='#b9efff';ctx.lineWidth=1.5;ctx.globalAlpha=.55;for(let i=0;i<4;i++){const rx=458+((frame*1.2+i*31)%65),ry=330+(i%3)*7;ctx.beginPath();ctx.ellipse(rx,ry,7+((frame+i*8)%5),2,0,0,Math.PI*2);ctx.stroke();}ctx.globalAlpha=1;
    ctx.restore();
  }
  function drawBird(b,scatter){
    const x=b.x,y=b.y+Math.sin(frame*.07+b.phase)*4;
    ctx.save();ctx.translate(x,y);ctx.scale(b.s, b.s*(scatter?1.2:1));
    ctx.strokeStyle='#26352c';ctx.lineWidth=3;ctx.lineCap='round';
    const flap=Math.sin(frame*.22+b.phase)*(scatter?13:8);
    ctx.beginPath();ctx.moveTo(-13,0);ctx.quadraticCurveTo(-7,-flap,0,0);ctx.quadraticCurveTo(7,-flap,13,0);ctx.stroke();
    ctx.restore();
  }
  window.draw=function(){originalDraw();frame++;waterfall();const scatter=Date.now()<scatterUntil;birds.forEach(b=>{b.x+=scatter?b.s*4.2:b.s*1.1;if(b.x>980)b.x=-25;drawBird(b,scatter);});};
  // Botão para a atividade de caça: as aves levantam voo e se afastam pelo céu.
  const btn=document.createElement('button');btn.id='huntToggle';btn.className='modebtn';btn.type='button';btn.textContent='🪶 Observar aves';
  const header=document.querySelector('header div:last-child');if(header)header.appendChild(btn);
  btn.addEventListener('click',()=>{
    hunting=!hunting;
    if(hunting){scatterUntil=Date.now()+6500;btn.textContent='🪶 Aves levantaram voo';if(typeof window.say==='function')say('Você começou a atividade de caça. As aves levantam voo e cruzam o céu do sítio.');}
    else{btn.textContent='🪶 Observar aves';if(typeof window.say==='function')say('A atividade de caça foi encerrada. As aves continuam voando pelo sítio.');}
  });
  // Atualização visual contínua no mapa 2D.
  const tick=()=>{if(!document.hidden&&document.getElementById('game')?.offsetParent)window.draw();requestAnimationFrame(tick);};
  requestAnimationFrame(tick);
})();
/* Cachoeira 3D com lago e peixes animados. */
(()=>{let installed=false;function install(){const T=window.__sitioThree,scene=window.__sitioScene;if(installed||!T||!scene)return;installed=true;
const group=new T.Group();group.name='Cachoeira e lago com peixes';group.position.set(43,0,11);scene.add(group);
const mat=(color,roughness=.35,transparent=false,opacity=1)=>new T.MeshStandardMaterial({color,roughness,transparent,opacity,side:T.DoubleSide});
const pond=new T.Mesh(new T.CircleGeometry(8.8,48),mat('#287fa4',.22));pond.rotation.x=-Math.PI/2;pond.position.y=.12;pond.scale.set(1.18,.72,1);pond.receiveShadow=true;group.add(pond);
const edge=new T.Mesh(new T.TorusGeometry(8.7,.42,8,48),mat('#6e705d',.95));edge.rotation.x=Math.PI/2;edge.position.set(0,.08,0);edge.scale.set(1.18,.72,1);group.add(edge);
for(let i=0;i<16;i++){const rock=new T.Mesh(new T.DodecahedronGeometry(.65+(i%4)*.22,0),mat(i%2?'#77796b':'#918b78',.95)),a=i*Math.PI*2/16;rock.position.set(Math.cos(a)*9.1,.35,Math.sin(a)*6.5);rock.scale.y=.65;rock.castShadow=true;group.add(rock);}
const cliff=new T.Mesh(new T.BoxGeometry(9,5.8,1.8),mat('#6e6b5d',.98));cliff.position.set(0,3.1,-7.8);cliff.castShadow=true;group.add(cliff);
for(let i=0;i<9;i++){const stone=new T.Mesh(new T.DodecahedronGeometry(1.1+(i%3)*.35,0),mat(i%2?'#85806d':'#625f53',.95));stone.position.set(-4.3+i*1.05,5.3+(i%2)*.4,-7.7);stone.castShadow=true;group.add(stone);}
const fall=new T.Mesh(new T.PlaneGeometry(5.4,4.8),mat('#72d4f1',.18,true,.82));fall.position.set(0,3,-6.65);group.add(fall);
const foam=new T.Mesh(new T.PlaneGeometry(6.4,1.2),mat('#d7f7ff',.2,true,.65));foam.rotation.x=-Math.PI/2;foam.position.set(0,.25,-5.3);group.add(foam);
const fish=[],colors=['#f2b84b','#e97848','#e9f0e7','#42b8a9','#e3cf5a','#ee8e52'];for(let i=0;i<8;i++){const f=new T.Group(),color=mat(colors[i%colors.length],.35),body=new T.Mesh(new T.SphereGeometry(.42,14,10),color);body.scale.set(1.45,.62,.7);f.add(body);const tail=new T.Mesh(new T.ConeGeometry(.28,.55,3),color);tail.rotation.z=Math.PI/2;tail.position.x=-.65;f.add(tail);const eye=new T.Mesh(new T.SphereGeometry(.055,8,8),mat('#182d33',.2));eye.position.set(.48,.12,.23);f.add(eye);f.position.set((i%4-1.5)*2.3,.45+(i%3)*.15,Math.floor(i/4)?2.4:-1.8);group.add(f);fish.push({f,tail,phase:i*.9,speed:.55+(i%4)*.16,baseZ:f.position.z});}
group.userData.label='Lago da cachoeira — peixes coloridos nadando';if(Array.isArray(window.__sitioPickables))window.__sitioPickables.push(group);
let t=0;function animateFish(){if(!group.parent)return;requestAnimationFrame(animateFish);t+=.016;fish.forEach(o=>{o.f.position.x=Math.sin(t*o.speed+o.phase)*5.6;o.f.position.z=o.baseZ+Math.cos(t*.7+o.phase)*2.4;o.f.rotation.y=Math.cos(t*o.speed+o.phase)>=0?0:Math.PI;o.tail.rotation.y=Math.sin(t*8+o.phase)*.45;o.f.position.y=.35+Math.sin(t*2+o.phase)*.13;});fall.material.opacity=.65+Math.sin(t*5)*.12;foam.material.opacity=.45+Math.sin(t*4)*.18;}animateFish();}
const timer=setInterval(()=>{if(window.__sitioThree&&window.__sitioScene){clearInterval(timer);install();}},350);})();
