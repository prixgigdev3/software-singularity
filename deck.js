(function(){
 var stage=document.getElementById('stage'),slides=[].slice.call(document.querySelectorAll('.slide')),
 bar=document.getElementById('bar'),cur=document.getElementById('cur'),i=0,N=slides.length;
 function fit(){var s=Math.min(window.innerWidth/3840,window.innerHeight/2160);stage.style.transform='scale('+s+')'}
 function pad(n){return (n<10?'0':'')+n}
 function go(n,push){i=Math.max(0,Math.min(N-1,n));slides.forEach(function(el,k){el.classList.toggle('on',k===i)});stage.classList.toggle('dark',slides[i].classList.contains('dark'));stage.classList.toggle('photoL',slides[i].classList.contains('now'));
  bar.style.width=((i+1)/N*100)+'%';cur.textContent=pad(i+1);
  if(push!==false)history.replaceState(null,'','#'+(i+1))}
 function hashN(){var m=/^#(\d+)/.exec(location.hash);return m?parseInt(m[1],10)-1:0}
 document.addEventListener('keydown',function(e){var k=e.key;
  if(k==='ArrowRight'||k==='ArrowDown'||k===' '||k==='PageDown'||k==='Enter'){e.preventDefault();go(i+1)}
  else if(k==='ArrowLeft'||k==='ArrowUp'||k==='PageUp'||k==='Backspace'){e.preventDefault();go(i-1)}
  else if(k==='Home'){go(0)}else if(k==='End'){go(N-1)}
  else if(k==='f'||k==='F'){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen()}});
 document.addEventListener('click',function(e){if(e.clientX<window.innerWidth*0.25)go(i-1);else go(i+1)});
 var tx=null;document.addEventListener('touchstart',function(e){tx=e.touches[0].clientX},{passive:true});
 document.addEventListener('touchend',function(e){if(tx===null)return;var d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>40)go(d<0?i+1:i-1);tx=null});
 window.addEventListener('hashchange',function(){go(hashN(),false)});
 window.addEventListener('resize',fit);fit();go(hashN(),false);
})();
