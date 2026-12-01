/* Natureza do Sítio do Meira: cachoeira central e aves voando ao iniciar a caça. */
(()=> {
  const canvas=document.getElementById('game');
  if(!canvas||!window.ctx)return;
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