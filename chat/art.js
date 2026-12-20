// A small, hand-drawn pixel scene for the start screen. The palette changes
// with the page; all geometry lands on the same 288 x 118 grid.
function landscape(){
  const ctx=document.getElementById('temple').getContext('2d');
  const dark=document.documentElement.classList.contains('dark');
  const colors=dark?['#181a22','#1c2336','#293653','#384d7d','#4867ae','#6789df','#90aeff','#bbd7ff','#f2f5ff']:
    ['#ffffff','#eff5ff','#dce9ff','#b8d1ff','#88aeff','#5e8df8','#3969e5','#2147bd','#172d83'];
  let seed=17;
  const rand=n=>Math.floor(n*((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296));
  function rect(x,y,w,h,c){ctx.fillStyle=colors[c];ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
  function line(x,y,x2,y2,c){
    let d=Math.max(1,Math.abs(x-x2),Math.abs(y-y2));
    for(let i=0;i<=d;i++)rect(x+(x2-x)*i/d,y+(y2-y)*i/d,1,1,c);
  }
  function disk(x,y,r,c){
    for(let dy=-r;dy<=r;dy++){
      const dx=Math.round(Math.sqrt(r*r-dy*dy));
      rect(x-dx,y+dy,2*dx+1,1,c);
    }
  }
  function cloud(x,y,w,high,tone){
    // Outline the connected lobes as one silhouette.
    const lobes=[[.02,.06],[.15,.19],[.27,.24],[.4,.34],[.53,.27],[.65,.17],[.77,.21],[.92,.09]];
    let prev=0;
    for(let i=0;i<w;i++){
      let h=1;
      for(let [p,r] of lobes){
        const dis=(i-w*p)/(r*w*.47);
        if(Math.abs(dis)<1)h=Math.max(h,Math.round((1+Math.sqrt(1-dis*dis))*r*high*1.46));
      }
      const left=x+i,top=y-h;
      rect(left,top,1,h,0);
      if(prev)line(left-1,y-prev,left,top,tone);
      prev=h;
      for(let k=0;k<h-1;k++){
        if(k<2 || k<h*.46 && (left+k)%3===1 || k<h*.68 && !rand(8))rect(left,y-1-k,1,1,tone-1);
      }
    }
    for(let i=0;i<w/4;i++)rect(x+rand(w)-4,y+rand(4),rand(10)+1,1,rand(2)+1);
  }
  rect(0,0,288,118,0);
  // Distant banks and high wisps
  cloud(38,57,71,19,2);cloud(181,57,62,26,2);
  cloud(17,70,80,19,3);cloud(203,69,63,17,3);
  cloud(73,79,154,33,3);
  for(const [x,y,n] of [[14,74,19],[35,48,13],[55,31,11],[63,29,5],[42,39,4],[212,26,10],[219,28,15],[240,47,15],[251,45,4],[262,72,13],[26,77,8],[220,36,5]])rect(x,y,n,1,3);
  // A grove of stepped cypresses
  function tree(x,y,h){
    rect(x-1,y-h,2,h,7);
    for(let j=0;j<h-3;j++){
      const n=Math.floor(Math.sin(j/h*2.85)*h/8);
      rect(x-n,y-h+j,2*n+1,1,6);
      rect(x,y-h+j,n+rand(2),1,7);
      if(n>1)rect(x-n+rand(n),y-h+j,1,1,4);
      if(rand(3)===0)rect(x+rand(n+1),y-h+j,1,1,8);
    }
  }
  for(const [x,y,h] of [[81,82,26],[89,81,43],[98,79,32],[191,78,32],[198,80,47],[206,81,33],[215,84,20]])tree(x,y,h);
  // Side colonnade and its recessed cella
  for(let x=160;x<190;x++){
    let rise=Math.floor((x-160)/6);
    rect(x,35+rise,1,46-rise*2,8);
    rect(x,41+rise,1,5,7);
    rect(x,74-rise,1,5,6);
  }
  for(let x=184;x>160;x-=6){
    const dy=(x-160)/6;
    rect(x,39+dy,4,37-2*dy,6);rect(x,41+dy,1,33-2*dy,4);
    rect(x+3,39+dy,1,37-2*dy,7);
    rect(x-1,40+dy,6,2,5);rect(x-1,75-dy,6,2,5);
  }
  // Shadowed panels behind the front columns
  rect(102,34,61,45,7);rect(105,50,54,24,6);
  rect(122,46,20,32,8);rect(124,49,16,27,7);
  for(let i=0;i<88;i++)rect(104+rand(55),44+rand(28),1,1,rand(2)+6);
  for(let x=102;x<=162;x+=12){
    rect(x-4,42,9,36,8);rect(x-4,43,7,34,2);rect(x-4,43,2,34,0);
    rect(x-1,43,1,34,4);rect(x+1,43,1,34,5);rect(x+2,43,1,34,6);
    rect(x-3,43,6,3,4);rect(x-3,43,6,1,6);
    for(const [dy,shade] of [[0,1],[1,5],[2,3]])rect(x-5+Math.floor(dy/2),40+dy,11-dy,1,shade);
    rect(x-5,75,10,2,2);rect(x-5,76,10,1,4);rect(x-5,77,10,1,1);
    rect(x-4,46+rand(19),2,2,2);
  }
  // Marble steps
  for(let k=0;k<6;k++){
    const y=78+k*3,s=k*2;
    rect(94-s,y,76+2*s,1,7);rect(94-s,y+1,76+2*s,1,1);rect(94-s,y+2,76+2*s,1,4);
    for(let j=0;j<3;j++)line(169+s,y+j,191+s,y-5+j,j===1?4:7);
    for(let j=0;j<5;j++)rect(96+rand(69),y+2,rand(4),1,5);
  }
  // Sloping tiled roof, cornice, frieze and inset triangular pediment
  for(let i=0;i<41;i++){
    const y=9+Math.floor(i*.55);
    const len=32-Math.floor(i*.22);
    rect(132+i,y,len,36-y,6);
    line(132+i,y,132+i+len,y+6,7);
    if(i%5===0)line(133+i,y+1,132+i+len,y+7,4);
  }
  for(let j=0;j<11;j++)line(169,30+j,193,36+j,[7,4,7,6,8,7,7,7,5,8,7][j]);
  for(let x=92;x<=172;x++){
    const h=Math.floor(Math.abs(132-x)*.55);
    rect(x,8+h,1,24-h,7);
    rect(x,10+h,1,2,1);rect(x,12+h,1,1,4);
    if(h<17){
      rect(x,15+h,1,16-h,3);
      rect(x,15+h,1,1,5);
      if((x+1)%4===0)rect(x,16+h,1,15-h,2);
    }
  }
  rect(92,31,81,2,7);rect(94,33,77,1,1);rect(96,34,73,5,5);
  for(let x=97;x<168;x+=4){rect(x,34,2,4,1);rect(x+2,34,1,4,7)}
  rect(96,38,73,1,7);rect(95,39,75,1,1);
  disk(132,24,4,6);disk(132,24,3,2);rect(131,21,2,5,5);
  // Small olive foliage and foreground clouds
  for(const x of [86,193,70,207,97,180]){
    for(let i=0;i<18;i++){
      const xx=x+rand(19)-9,yy=87-rand(12);
      disk(xx,yy,rand(3)+2,5+rand(3));rect(xx-2,yy-2,2,1,3);
    }
  }
  cloud(49,92,62,20,4);cloud(170,91,71,21,4);
  cloud(67,102,148,12,3);cloud(103,108,63,11,2);
  for(let i=0;i<50;i++)rect(30+rand(221),94+rand(11),rand(8)+1,1,rand(3)+1);
  for(const [x,y,r] of [[53,58,2],[80,24,3],[92,14,1],[187,17,2],[233,58,2],[60,85,1],[225,81,1],[72,46,1],[167,8,1]]){
    rect(x-r,y,2*r+1,1,5);rect(x,y-r,1,2*r+1,5);
  }
  for(const [x,y] of [[97,27],[65,38],[190,26],[206,19],[214,23]]){
    rect(x,y,2,1,6);rect(x+2,y+1,1,1,6);rect(x+3,y,2,1,6);
  }
}
landscape();document.addEventListener('palette',landscape);
