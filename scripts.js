(function(){
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  // partner logo placeholders
  var t=document.getElementById('track'),h='';
  for(var r=0;r<2;r++)for(var i=1;i<=12;i++)h+='<div class="lg">LOGO '+(i<10?'0':'')+i+'</div>';
  t.innerHTML=h;
  // deep field: 3 depth layers, scroll + pointer parallax
  var cv=document.getElementById('deep'),cx=cv.getContext('2d'),W,H,S=[],mx=0,my=0,sy=0,dpr=Math.min(devicePixelRatio||1,2);
  function size(){W=cv.width=innerWidth*dpr;H=cv.height=innerHeight*dpr;S=[];var n=Math.round(innerWidth*innerHeight/6500);for(var i=0;i<n;i++)S.push({x:Math.random(),y:Math.random(),z:Math.random()*.9+.1,tw:Math.random()*6})}
  size();addEventListener('resize',size);
  addEventListener('pointermove',function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5},{passive:true});
  function draw(ts){
    cx.clearRect(0,0,W,H);
    for(var i=0;i<S.length;i++){var s=S[i];
      var x=((s.x+mx*.05*s.z)%1+1)%1*W;
      var y=((s.y-sy*.00018*s.z+my*.05*s.z)%1+1)%1*H;
      var a=.25+.55*s.z*(.6+.4*Math.sin(ts/1200+s.tw));
      cx.beginPath();cx.arc(x,y,(.4+s.z*1.5)*dpr,0,6.283);
      cx.fillStyle=s.z>.7?'rgba(150,215,255,'+a+')':'rgba(200,210,255,'+a+')';cx.fill();
    }
    if(!reduce)requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
  // scroll: parallax layers + stacking depth
  var par=document.querySelectorAll('[data-p]'),cards=[].slice.call(document.querySelectorAll('.card')),tick=false;
  function update(){
    tick=false;sy=scrollY;
    par.forEach(function(el){el.style.translate='0 '+(sy*parseFloat(el.dataset.p)*-1)+'px'});
    document.querySelector('.aurora').style.transform='translateY('+(sy*-.05)+'px)';
    if(innerWidth>600)cards.forEach(function(c,i){
      var n=cards[i+1];if(!n){return}
      var d=n.getBoundingClientRect().top-c.getBoundingClientRect().top;
      var k=Math.max(0,Math.min(1,1-d/c.offsetHeight));
      c.style.transform='scale('+(1-k*.06)+')';c.style.filter='brightness('+(1-k*.35)+')';
    });
  }
  addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(update)}},{passive:true});
  update();
  // reveal expertise cards
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var el=e.target,i=[].indexOf.call(el.parentNode.children,el);el.style.transitionDelay=(i%3*110)+'ms';el.classList.add('in');io.unobserve(el)}})},{threshold:.2});
  document.querySelectorAll('.ex').forEach(function(el){io.observe(el)});
})();
