/* anim.js — aparición suave de los bloques al bajar */
(function(){
 if(!('IntersectionObserver' in window)) return;
 if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
 var st=document.createElement('style');
 st.textContent='.rv{opacity:0;transform:translateY(28px);transition:opacity .8s ease,transform .8s ease}.rv.in{opacity:1;transform:none}';
 document.head.appendChild(st);
 var sel='main section, body > section, .vc-card, .lec-card, [data-hem-rejilla] > a, .p2-dato';
 var els=[].slice.call(document.querySelectorAll(sel)).filter(function(e){return e.id!=='inicio'&&!e.closest('header')&&!e.closest('footer');});
 var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}});},{rootMargin:'0px 0px -8% 0px',threshold:.06});
 var vh=window.innerHeight;
 els.forEach(function(e){ if(e.getBoundingClientRect().top<vh){return;} e.classList.add('rv'); io.observe(e); });
 document.addEventListener('lec-nuevos',function(){});
 setTimeout(function(){[].forEach.call(document.querySelectorAll(sel),function(e){if(!e.classList.contains('rv')&&e.getBoundingClientRect().top>window.innerHeight&&!e.closest('header')&&!e.closest('footer')&&e.id!=='inicio'){e.classList.add('rv');io.observe(e);}});},900);
})();
