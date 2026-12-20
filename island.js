// Landscape for the landing page. Draw on an integer grid, then scale with
// nearest-neighbor sampling. The scene stays separate from the chat runtime.
(() => {
  const canvas=document.getElementById('island');
  const background=document.createElement('canvas'), foreground=document.createElement('canvas');
  let ctx,visible=true;
  const still=matchMedia('(prefers-reduced-motion: reduce)');
  let w,h,seed,ox,oy,timer;
  function rand(n){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return Math.floor(seed*n/4294967296)}
  function box(x,y,a,b,c){
    ctx.fillStyle=c;
    ctx.fillRect(Math.round(x),Math.round(y),Math.round(a),Math.round(b));
  }
  function line(x,y,X,Y,c,size=1){
    const n=Math.max(Math.abs(x-X),Math.abs(y-Y),1);
    for(let i=0;i<=n;i++)box(x+(X-x)*i/n,y+(Y-y)*i/n,size,size,c);
  }
  function poly(c,...p){
    const ys=p.filter((_,i)=>i%2);
    for(let y=Math.min(...ys);y<Math.max(...ys);y++){
      const cuts=[];
      for(let j=p.length-2,i=0;i<p.length;j=i,i+=2){
        const a=p[j+1],b=p[i+1];
        if((a<=y&&b>y)||(a>y&&b<=y))cuts.push(p[j]+(y-a)*(p[i]-p[j])/(b-a));
      }
      cuts.sort((a,b)=>a-b);
      for(let i=0;i<cuts.length;i+=2){
        const start=Math.round(cuts[i]);
        box(start,y,Math.max(1,Math.round(cuts[i+1])-start),1,c);
      }
    }
  }
  function oval(x,y,rx,ry,c){
    for(let j=-ry;j<=ry;j++){
      const a=Math.round(rx*Math.sqrt(1-j*j/(ry*ry)));
      box(x-a,y+j,2*a+1,1,c);
    }
  }
  function cloud(x,y,r,shade,light){
    const parts=[[-.65,.12,.35],[-.34,0,.42],[0,-.12,.55],[.46,.04,.36],[.71,.14,.26]];
    for(const [dx,dy,s] of parts)oval(x+dx*r,y+dy*r,Math.ceil(s*r),Math.ceil(s*r*.63),shade);
    for(const [dx,dy,s] of parts)oval(x+dx*r-r*.06,y+(dy-.08)*r,Math.ceil(s*r*.97),Math.ceil(s*r*.6),light);
    box(x-r*.9,y+r*.21,1.8*r,r*.1,shade);
    for(let j=0;j<6;j++)box(x-r+rand(2*r),y+r*.28+rand(6),3+rand(r/2),1,shade);
  }
  function horizon(phone){
    const g=ctx.createLinearGradient(0,0,0,h);
    for(const [p,c] of [[0,'#a6ccff'],[.46,'#c6e7ff'],[.68,'#ffefdc'],[1,'#e7d9ff']])g.addColorStop(p,c);
    box(0,0,w,h,g);
    cloud(ox+121,oy+46,44,'#deeeff','#ffffffcc');
    cloud(ox+225,oy+65,32,'#eef4ff','#fffcf3');
    cloud(ox+56,oy+93,53,'#d7ecff','#fffdf7');
    cloud(ox+241,oy+111,61,'#d5e6ff','#fffdf7');
    for(let i=0;i<18;i++)box(rand(w),rand(h*.62)+h*.14,rand(30)+6,1,'#ffffff99');
    const wash=ctx.createLinearGradient(0,0,w,0);
    wash.addColorStop(0,'#f3f9ff');wash.addColorStop(.29,'#eff7fff7');
    wash.addColorStop(.47,'#e8f5ffca');wash.addColorStop(.75,'#e8f4ff00');
    if(!phone)box(0,0,w,h,wash);
    else{
      const mobile=ctx.createLinearGradient(0,0,0,oy+72);
      mobile.addColorStop(0,'#e3f1ff');mobile.addColorStop(.68,'#f5fbff');mobile.addColorStop(1,'#e0f2ff00');
      box(0,0,w,oy+72,mobile);
    }
  }
  function clouds(y,r,shade,light){
    for(let x=-r;x<w+r;x+=r){
      const size=r+rand(r/2);
      const top=y+rand(r/3)-Math.round((Math.abs(x-w*.47)/w)**3*r*2);
      box(x-size,top+size*.28,size*2,h,shade);
      cloud(x,top,size,shade,light);
    }
  }
  function distant(x,y,s){
    ctx.save();ctx.translate(x,y);
    poly('#9eb1eb',-s,0,s,0,s*.35,s*.58,-s*.16,s*.86,-s*.7,s*.45);
    poly('#becffb',-s,0,s*.1,0,-s*.21,s*.8,-s*.7,s*.45);
    box(-s,-1,s*2,2,'#9abcdc');
    for(let a=-s+3;a<s;a+=3)box(a,-rand(4),3,4,'#90b5dc');
    for(let i=-1;i<2;i++){
      const height=rand(s*.64)+4;
      box(i*6,-height,4,height-2,'#a6bcee');box(i*6,-height,2,height-2,'#f1f6ff');
      box(i*6-1,-height-1,6,2,'#d8e8ff');
    }
    ctx.restore();
  }
  const rock=['#252e72','#313e90','#404fa8','#5566bc','#7989d9','#a2b2f4'];
  function shard(x,y,r){
    poly(rock[2],x-r,y,x,y-r,x+r,y,x,y+r*2);
    poly(rock[4],x-r,y,x,y-r,x,y+r,x-r*.6,y+r*.6);
    box(x-r+1,y-1,r,2,rock[5]);
  }
  function cliff(){
    // Overlapping vertical facets, tapering to the underside of the island.
    poly(rock[0],13,118,226,116,222,137,211,142,200,157,183,159,178,175,152,181,139,199,126,195,114,207,99,190,86,185,80,168,62,171,49,154,33,150,27,139,19,136);
    for(let x=16;x<220;){
      const n=5+rand(13);
      const len=14+Math.floor(63*(1-Math.abs(x-117)/108))+rand(12);
      const t=117+len,index=rand(2)+(x<66?2:x<145?1:0);
      poly(rock[index],x,119,x+n,116,x+n,t-9,x+n*.45,t+1,x,t-3);
      poly(rock[index+1],x,118,x+n*.36,118,x+n*.52,t-4,x,t-7);
      box(x,t-14,2,8,rock[index+2]);
      for(let j=0;j<5;j++)box(x+rand(n),124+rand(Math.max(1,len-17)),1+rand(3),2+rand(8),rock[index+rand(3)]);
      x+=n-1;
    }
    poly('#24519a',12,114,225,112,217,123,196,133,175,131,166,140,138,138,129,144,94,134,64,139,41,131,18,130);
    // Moss shelves and little vines.
    for(let i=0;i<110;i++){
      const x=18+rand(201),y=118+rand(10)+Math.round(7*Math.sin((x-18)*.015));
      box(x,y,rand(6)+1,2+rand(9),'#224b89');
      if(i%3===0){
        const length=rand(23);
        for(let j=0;j<length;j++)box(x+rand(2),y+j,1+rand(2),2,j+3>length?'#6ed4b3':'#309a99');
      }
    }
    for(const [x,y,r] of [[11,144,4],[37,163,2],[62,178,5],[75,191,2],[100,205,2],[152,198,3],[186,173,4],[213,151,3],[234,131,2],[-9,120,3]])shard(x,y,r);
  }
  function leaves(x,y,r,palette){
    oval(x,y,r,Math.ceil(r*.84),palette[0]);
    for(let i=0;i<r*4;i++){
      const dx=rand(2*r)-r;
      const dy=rand(Math.floor(1.6*Math.sqrt(r*r-dx*dx)))-.82*Math.sqrt(r*r-dx*dx);
      const index=Math.min(3,Math.max(0,Math.floor(1.3-(dx+dy)/r*1.45+rand(2))));
      box(x+dx,y+dy,1+rand(4),1+rand(3),palette[index]);
    }
  }
  const greens=['#175785','#198789','#53b876','#a3de71'];
  const blue=['#254187','#2b64aa','#3599b1','#6cdaa1'];
  const amber=['#b76b61','#ed984e','#ffcd58','#ffed95'];
  function tree(x,y,r,pal){
    box(x-1,y-r*2,3,r*2,'#66466a');
    line(x,y-3,x-r,y-r-7,'#66466a',2);
    line(x,y-5,x+r,y-2*r,'#553966',2);
    leaves(x-r,y-r-7,r-1,pal);leaves(x+r-3,y-2*r,r,pal);
    leaves(x-3,y-3*r+2,r,pal);
  }
  function cypress(x,y,n){
    box(x-1,y-8,2,8,'#58487a');
    for(let i=0;i<n;i++){
      const b=Math.floor(Math.sin((i/n)**1.5*Math.PI)*4)+rand(2);
      box(x-b,y-n+i-5,b*2+1,1,'#195884');
      box(x-b,y-n+i-5,b+rand(2),1,rand(3)?'#289785':'#65c77a');
    }
  }
  function column(x,y,width,bottom,shadow){
    const c=shadow?['#4555a8','#727ed1','#a4b6f2','#ced9ff']:['#6479c3','#a8baf2','#fff1d3','#fffef0'];
    const n=bottom-y;
    box(x,y,width,n,c[0]);
    box(x,y,width-1,n,c[1]);
    box(x,y,Math.ceil(width*.66),n,c[2]);
    box(x,y,2,n,c[3]);
    for(let i=3;i<width-1;i+=3)box(x+i,y+6,1,n-10,c[i<width*.5?1:0]);
    box(x,y,width,4,c[1]);box(x,y,width,2,c[0]);
    for(const [j,a] of [[0,2],[2,1],[n-5,1],[n-3,2]]){
      box(x-a,y+j,width+a*2,2,c[0]);box(x-a,y+j,width+a*2-2,1,c[2]);
      box(x-a,y+j,Math.ceil(width*.54),1,c[3]);
    }
    box(x-1,y+4,width+2,1,c[1]);
  }
  function temple(){
    // A front colonnade with a receding side and a lit sanctuary.
    const white='#fffceb',cream='#ffe4ac',lav='#b0bff7',indigo='#4d60b9',navy='#273988';
    poly(navy,52,67,162,67,199,52,199,100,162,115,52,115);
    for(let i=0;i<5;i++){
      const x=50-i*3,y=106+i*3,right=163+i*3;
      box(x,y,right-x,4,i===4?indigo:'#8298df');
      box(x,y,right-x,2,i%2?cream:white);
      poly('#6477ca',right,y,right+36,y-13,right+36,y-9,right,y+4);
      line(right,y,right+36,y-13,lav);
      for(let j=0;j<9;j++)box(x+rand(105),y+2,2+rand(5),1,lav);
    }
    for(let i=4;i>0;i--)column(153+i*9,63-3*i,8,106-3*i,true);
    box(54,63,105,43,'#3d54ad');
    box(65,67,83,39,'#7286d0');
    for(const x of [72,86,120,135])column(x,63,7,106,true);
    box(92,73,26,33,navy);box(94,75,22,31,'#e3984c');box(96,77,18,29,'#ffc24b');
    box(99,79,13,27,'#ffdf6f');box(102,80,7,26,white);box(93,73,25,2,white);
    for(const x of [54,73,90,112,130,149])column(x,63,10,107,false);
    for(let i=0;i<5;i++){
      box(99-2*i,106+3*i,14+4*i,2,'#fffac0');
      box(100-2*i,108+3*i,12+4*i,1,'#f0b555');
    }
    poly(indigo,160,50,202,37,202,53,160,67);
    for(let i=0;i<5;i++)line(160,52+i*3,202,38+i*3,i===2?navy:lav);
    box(48,51,116,14,indigo);
    for(const [y,n,c] of [[51,2,white],[53,2,'#e4a452'],[55,5,lav],[60,2,white],[62,1,'#ffc865']])box(48,y,116,n,c);
    for(let x=51;x<162;x+=5)box(x,55,3,4,white);
    poly('#475bb5',103,21,144,10,205,38,165,52);
    for(let i=0;i<11;i++)line(111+5*i,24+2.4*i,148+5*i,13+2.4*i,'#7a8ee0');
    line(143,10,204,38,'#ffcb77',2);
    line(104,21,143,10,white,2);
    line(165,51,205,38,'#fff3c6',2);
    poly('#ffc461',44,51,106,18,168,51,168,54,44,54);
    poly(white,44,49,106,17,168,49,168,52,44,52);
    poly('#cf8648',51,50,106,22,161,50);
    poly('#657bca',58,49,106,25,154,49);
    poly('#95a8ed',66,48,106,29,146,48);
    line(56,50,156,50,cream);
    for(let i=0;i<16;i++){
      const x=106+Math.round(Math.cos(i*Math.PI/15)*23);
      const y=46-Math.round(Math.sin(i*Math.PI/15)*10);
      line(106+(x-106)*.62,46+(y-46)*.62,x,y,'#ffe49d');
    }
    oval(106,42,7,7,'#c38141');oval(106,41,7,7,'#ffcf58');oval(105,40,5,5,'#fff599');
    // Gilded finial.
    box(104,0,5,20,'#ba763a');box(98,5,17,5,'#ba763a');
    box(104,0,4,19,'#ffbd33');box(98,5,16,4,'#ffbd33');
    box(104,0,2,18,'#fff6a9');box(98,5,16,2,'#fff6a9');
    box(103,16,7,3,'#ffd55e');
  }
  function fall(x,y,n,phase){
    const palette=['#2c83ce','#4cb9ee','#57def6','#abfaff','#f1ffff'];
    const length=h-oy-y;
    box(x,y,n,length,palette[1]);
    for(let i=0;i<n;i++){
      const j=rand(4);
      box(x+i,y,1,length,palette[j]);
      const t=rand(55),speed=2+rand(3);
      for(let a=0;a<length/26;a++){
        box(x+i,y+a*26+(phase*speed+t)%26,1,2+rand(10),palette[j+1]);
      }
    }
    box(x-1,y-1,n+2,2,palette[4]);
    box(x+2,y+1,n-4,1,palette[3]);
    for(let i=0;i<22;i++){
      box(x+rand(n+10)-5,y+5+(rand(55)+phase*2)%55,1,1,'#e6ffff');
    }
  }
  function glint(x,y,size,c){
    box(x,y-size,1,2*size+1,c);box(x-size+1,y,2*size-1,1,c);
    if(size>3)box(x-1,y-1,3,3,c);
  }
  function landscape(){
    ctx.save();ctx.translate(ox,oy);
    cliff();
    oval(119,117,106,14,'#248f8a');oval(119,114,104,13,'#68c875');
    oval(109,113,89,12,'#a9e778');
    tree(54,103,13,greens);
    cypress(31,112,29);cypress(40,111,40);
    cypress(189,104,48);cypress(201,103,35);
    temple();
    poly('#e9be85',83,121,128,121,113,129,75,128);
    poly('#ffe7ba',90,121,121,121,108,128,83,128);
    tree(203,112,10,amber);
    for(const [x,y,r,p] of [[26,113,9,blue],[37,114,8,greens],[46,114,5,amber],[198,117,10,blue],[214,112,9,greens],[181,114,9,greens],[164,118,6,greens],[154,122,4,amber],[66,122,5,greens],[74,124,3,amber]])leaves(x,y,r,p);
    for(let j=0;j<100;j++){
      const x=17+rand(205),y=Math.round(117+10*Math.sin((x-17)*.015))+rand(4)-2;
      if(x<78||x>115)box(x,y,rand(4)+1,rand(4)+1,greens[rand(4)]);
      if(j%3===0)box(x,y-4,2,1,rand(2)?'#fff8bd':'#ffd6cd');
    }
    for(const [x,y,s] of [[-7,77,4],[3,85,3],[17,72,2],[207,29,3],[222,25,4],[239,35,2]]){
      line(x-s*1.6,y-s,x-s,y-s,'#3b579c');
      line(x-s,y-s,x,y,'#3b579c');line(x,y,x+s,y-s,'#3b579c');
      line(x+s,y-s,x+s*1.6,y-s,'#3b579c');
    }
    ctx.restore();
  }
  function draw(phase){
    ctx.drawImage(background,0,0);
    ctx.save();ctx.translate(ox,oy);
    seed=79;
    fall(51,122,11,phase);fall(67,126,3,phase);fall(171,125,6,phase);
    for(const [x,y,r] of [[12,54,4],[181,8,3],[222,66,5],[235,84,2],[65,17,2],[1,75,2],[146,188,3],[7,162,3]]){
      glint(x,y,Math.max(2,r+Math.round(Math.sin(phase/26*6.28+x))),'#fffefa');
    }
    ctx.restore();
    ctx.drawImage(foreground,0,0);
  }
  function paint(phone){
    for(const layer of [background,foreground]){layer.width=w;layer.height=h}
    ctx=background.getContext('2d');
    seed=347;horizon(phone);
    clouds(h-38,43,'#ccd7ff','#fffdf6');
    distant(Math.round(w*.025),h-44,21);
    distant(w-8,h-60,16);
    landscape();
    ctx=foreground.getContext("2d");
    const haze=ctx.createLinearGradient(0,h-49,0,h-7);
    haze.addColorStop(0,'#ebedff00');haze.addColorStop(1,'#ebedff');
    box(0,h-49,w,50,haze);
    clouds(h-20,32,'#acbff7','#fff9fe');
    clouds(h-2,39,'#a4bcff','#dce6ff');
    // Flowering shrubs frame the two lower corners.
    for(const dir of [1,-1]){
      ctx.save();if(dir===-1){ctx.translate(w,0);ctx.scale(-1,1)}
      const end=Math.round(Math.min(w*.25,130));
      for(let layer=0;layer<3;layer++){
        for(let x=end;x>=-5;x-=7){
          const y=h+layer*9+6-Math.round(44*(1-x/end)**1.5)-rand(6);
          box(x-6,y,13,Math.max(0,h-y),["#5567b5","#334994","#1d2a6c"][layer]);
          leaves(x,y,rand(6)+7,[
            ['#5667b5','#7086d5','#93b7fc','#b1ceff'],
            ['#313e89','#4858a8','#637cdb','#8ca2fe'],
            ['#1d2a6c','#253984','#374cac','#5565cb']
          ][layer]);
          if(layer>0&&rand(3)===1){
            line(x,y,x-2,y-14,'#334ba0');
            box(x-4,y-13,4,2,'#fbaee4');box(x-3,y-16,2,6,'#ffdaed');box(x-3,y-14,2,2,'#ffbe56');
          }
        }
      }
      ctx.restore();
    }
  }
  function resize(){
    const width=canvas.clientWidth,height=canvas.clientHeight,phone=width<=800;
    const zoom=phone?Math.min(width/266,2.24):Math.min(width/515,height/301);
    w=canvas.width=Math.round(width/zoom);
    h=canvas.height=Math.round(height/zoom);
    ox=Math.round((phone?w/2:w/2+Math.min(width*.222,342)/zoom)-119);
    oy=Math.round(phone?h-227:h*.48-98);
    paint(phone);
    ctx=canvas.getContext("2d");
    draw(0);
  }
  let phase=0;
  function motion(){
    clearInterval(timer);
    if(ctx&&visible&&!still.matches&&!document.hidden)timer=setInterval(()=>{
      phase=(phase+1)%26;
      draw(phase);
    },180);
  }
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;motion()}).observe(canvas);
  new ResizeObserver(resize).observe(canvas);
  still.addEventListener('change',motion);
  document.addEventListener('visibilitychange',motion);
  resize();motion();
})();
