(() => {
  // flower people cut from the painting, drifting slowly down the page
  const drops=[["sun-flower",4,320,56,-6,-30,20,9],["violet-flower",66,300,64,-36,25,-18,11],["sun-flower",40,220,72,-52,15,-25,8],["violet-flower",14,240,60,-20,-20,30,10],["sun-flower",78,270,68,-46,30,-10,12]];
  const box=document.getElementById('float'); if(box) box.innerHTML=drops.map(([f,x,w,t,d,r1,r2,sw])=>`<div class="drop" style="--x:${x}%;--w:clamp(${Math.round(w*.55)}px,${(w/5.5).toFixed(1)}vw,${w}px);--t:${t}s;--d:${d}s;--s:${sw}s;--r1:${r1}deg;--r2:${r2}deg"><img src="art/${f}.webp" alt=""></div>`).join('');
})();
