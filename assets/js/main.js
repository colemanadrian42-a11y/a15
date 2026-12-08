(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
function seg(id,f,cb){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(b){b.addEventListener('click',function(){f(b.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.classList.toggle('on',x===b);});cb();});});}
var J='chicken',W=1.8,D=1,E=18,JD={chicken:[190,[45,45,45],20,15,0],beef:[180,[40,50,60],20,20,1],lamb:[180,[45,55,65],20,20,1],pork:[170,[60,60,60],30,25,0],nut:[180,[0,0,0],50,10,0]};
function hm(m){m=Math.round(m);var h=Math.floor(m/60),r=m%60;return h?(h+' h'+(r?' '+r:'')):r+' min';}function clk(t){t=(t%24+24)%24;var h=Math.floor(t),m=Math.round((t-h)*60);if(m===60){h++;m=0;}return ('0'+h).slice(-2)+':'+('0'+m).slice(-2);}
function rt(){var j=JD[J],cook=J==='nut'?j[2]:j[1][D]*W+j[2],rest=J==='nut'?10:Math.round(j[3]+W*4);$('rt-wv').textContent=W.toFixed(1)+' kg';$('rt-dw').style.display=j[4]?'':'none';$('rt-ev').textContent=clk(E);
 $('rt-c').innerHTML=j[0]+'&deg;C';$('rt-t').textContent=hm(cook);$('rt-r').textContent=hm(rest);$('rt-glow').style.animationDuration=(2.4-j[0]/200)+'s';
 var tIn=E-(cook+rest)/60,steps=[[tIn-0.75,'Take the joint out of the fridge'],[tIn-0.2,'Preheat the oven to '+j[0]+'°C'],[tIn,'Roast goes in'],[tIn+cook/60-0.9,'Potatoes into the hot fat'],[E-rest/60,'Out to rest; make the gravy'],[E-0.17,'Cook the greens'],[E,'Carve and serve']];
 $('rt-l').innerHTML=steps.map(function(s,i){return '<li style="animation-delay:'+(i*50)+'ms"><b>'+clk(s[0])+'</b><span>'+s[1]+'</span></li>';}).join('');}
if($('rt-t')){seg('rt-j',function(v){J=v;},rt);seg('rt-d',function(v){D=+v;},rt);$('rt-w').addEventListener('input',function(){W=+this.value;rt();});$('rt-e').addEventListener('input',function(){E=+this.value;rt();});rt();}
var N=6,TH=1,STY='meat';function q(v,u){if(u==='ml'){var r=Math.round(v/10)*10;return r>=1000?(r/1000).toFixed(1)+' l':r+' ml';}if(u==='tbsp'){var t=Math.round(v*2)/2;return t+' tbsp';}return v+(u?' '+u:'');}
function gr(){$('gr-n').textContent=N;var stock=N*80,fl=N/6*2*TH,fat=N/6*2,ing=[];
 if(STY==='meat')ing=[['Roasting-tin fat',q(fat,'tbsp')],['Plain flour',q(fl,'tbsp')],['Hot stock',q(stock,'ml')],['Resting juices','all of them'],['Redcurrant jelly or mustard','1 tsp']];
 else if(STY==='onion')ing=[['Butter',q(fat,'tbsp')],['Onions, thinly sliced',Math.max(1,Math.round(N/3))+''],['Plain flour',q(fl,'tbsp')],['Hot beef or vegetable stock',q(stock,'ml')],['Brown sugar','1 tsp']];
 else ing=[['Butter or oil',q(fat,'tbsp')],['Onion and mushrooms, chopped',Math.max(1,Math.round(N/4))+' handfuls'],['Plain flour',q(fl,'tbsp')],['Hot vegetable stock',q(stock,'ml')],['Soy sauce','1 tbsp']];
 $('gr-l').innerHTML=ing.map(function(x){return '<li><span>'+x[0]+'</span><b>'+x[1]+'</b></li>';}).join('');$('gr-fill').style.height=Math.min(90,25+N*4)+'%';
 $('gr-x').textContent=(TH<1?'A pouring gravy: thin enough to flow over the plate. ':TH>1?'A thick gravy that coats the back of a spoon generously. ':'A classic glossy gravy. ')+'About '+q(stock+N*10,'ml')+' in total, roughly 90 ml per person.';}
if($('gr-n')){$('gr-m').addEventListener('click',function(){if(N>1){N--;gr();}});$('gr-p').addEventListener('click',function(){if(N<24){N++;gr();}});seg('gr-t',function(v){TH=+v;},gr);seg('gr-s',function(v){STY=v;},gr);gr();}
})();
