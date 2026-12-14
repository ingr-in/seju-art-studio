import{e}from'./u.js';
export async function cp(){const art=window.currentArt||'';if(!art){alert('Please generate ASCII Art first!');return}
 const html=`<pre style="font-family:monospace;white-space:pre;line-height:1;margin:0">${e(art)}</pre>`;
 try{if(navigator.clipboard&&window.ClipboardItem){const item=new ClipboardItem({'text/plain':new Blob([art],{type:'text/plain'}),'text/html':new Blob([html],{type:'text/html'})});await navigator.clipboard.write([item])}else if(navigator.clipboard)await navigator.clipboard.writeText(art);else throw Error('Clipboard unavailable');alert('ASCII Art Copied Successfully!')}
 catch(err){const t=document.createElement('textarea');t.value=art;t.style.cssText='position:fixed;opacity:0';document.body.append(t);t.select();const ok=document.execCommand('copy');t.remove();alert(ok?'ASCII Art Copied!':'Copy Failed!')}
}
