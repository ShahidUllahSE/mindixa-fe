(function(){
var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.2});
document.querySelectorAll('.rv,.stmt').forEach(function(el){io.observe(el)});
var seq=[1,0,4,'W',6,2],base={r:181,w:3,o:32},balls=document.querySelectorAll('#over .ball'),sb=document.getElementById('sb'),
E={r:document.getElementById('runs'),w:document.getElementById('wk'),o:document.getElementById('ov'),c:document.getElementById('crr'),t:document.getElementById('to')};
function set(el,v){if(el.textContent!=String(v)){el.textContent=v;el.classList.remove('flip');void el.offsetWidth;el.classList.add('flip')}}
function paint(r,w,i,thisOver){set(E.r,r);set(E.w,w);E.o.textContent=base.o+'.'+i;var tot=base.o+i/6;E.c.textContent=(r/tot).toFixed(2);set(E.t,thisOver)}
function show(k){var v=seq[k],b=balls[k];b.textContent=v===0?'•':v;b.className='ball on '+(v==='W'?'bw':v===4?'b4':v===6?'b6':'b'+v)}
function run(){var k=0,r=base.r,w=base.w,to=0;balls.forEach(function(b){b.className='ball';b.textContent=''});paint(r,w,0,0);
 (function step(){if(k>=6){setTimeout(run,2600);return}
  var v=seq[k];show(k);if(v==='W'){w++;sb.classList.remove('shake');void sb.offsetWidth;sb.classList.add('shake')}else{r+=v;to+=v}
  k++;paint(r,w,k,to);setTimeout(step,950)})()}
if(reduce){seq.forEach(function(_,k){show(k);balls[k].style.transform='scale(1)'});paint(base.r+13,base.w+1,6,13)}else{setTimeout(run,1300)}
document.getElementById('cf').addEventListener('submit',function(ev){ev.preventDefault();var f=ev.target,m=document.getElementById('msg');
 if(!f.name.value.trim()||!f.email.validity.valid||!f.message.value.trim()){m.textContent='Please add your name, a valid email and a message.';return}
 location.href='mailto:hello@mindexa.pk?subject='+encodeURIComponent(f.subject.value||'Website enquiry')+'&body='+encodeURIComponent(f.message.value+'\n\n'+f.name.value+' ('+f.email.value+')');m.textContent='Opening your email app…'});
})();

(function(){var b=document.getElementById('ddb'),m=document.getElementById('ddm');if(!b)return;
function set(o){m.classList.toggle('open',o);b.setAttribute('aria-expanded',o)}
b.addEventListener('click',function(e){e.stopPropagation();set(!m.classList.contains('open'))});
document.addEventListener('click',function(e){if(!m.contains(e.target))set(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){set(false);b.focus()}})})();
