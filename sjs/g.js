import{gc}from'./c.js';import{e}from'./u.js';
export function g(){
 const $=id=>document.getElementById(id),v=id=>$(id)?.value;
 const text=v('text')||' ',style=v('fontstyle')||'Arial',chars=Array.from(v('chars')||'.'),fs=+v('fontSize')||16,w=Math.max(1,+v('width')||80),canvas=$('canvas'),preview=$('preview');
 if(!canvas||!preview)return;
 const ctx=canvas.getContext('2d');ctx.font=`bold ${fs}px "${style}"`;const m=ctx.measureText(text),tw=Math.ceil(m.width),th=Math.ceil(fs*1.4);
 canvas.width=tw+20;canvas.height=th+20;ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.font=`bold ${fs}px "${style}"`;ctx.fillStyle='#000';ctx.textBaseline='middle';ctx.fillText(text,10,canvas.height/2);
 const data=ctx.getImageData(0,0,canvas.width,canvas.height).data,cw=canvas.width/w,ch=cw*1.8,rows=Math.max(1,Math.floor(canvas.height/ch)),mode=v('colorMode'),c1=v('color1')||'#000000',c2=v('color2')||'#ffffff',angle=(+v('angle')||0)*Math.PI/180,bg=v('bg')||'#fff';
 preview.style.background=bg;let html='',plain='';
 for(let y=0;y<rows;y++){let line='';for(let x=0;x<w;x++){const px=Math.min(canvas.width-1,Math.floor((x+.5)*cw)),py=Math.min(canvas.height-1,Math.floor((y+.5)*ch)),brightness=data[(py*canvas.width+px)*4],level=Math.min(chars.length-1,Math.floor((255-brightness)/255*chars.length)),chx=chars.length===1?chars[0]:chars[level];line+=chx;let color=c1;if(mode==='gradient'){const nx=x/Math.max(1,w-1)-.5,ny=y/Math.max(1,rows-1)-.5,t=Math.max(0,Math.min(1,.5+nx*Math.cos(angle)+ny*Math.sin(angle)));color=gc(c1,c2,t)}html+=`<span style="color:${color}">${e(chx)}</span>`}plain+=line+(y<rows-1?'\n':'');if(y<rows-1)html+='\n'}
 const pre=document.createElement('pre');pre.innerHTML=html;preview.replaceChildren(pre);window.currentArt=plain;
}
