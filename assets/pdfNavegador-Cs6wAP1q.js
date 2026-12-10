import{_ as S}from"./index-D36tYhyc.js";const m=612,y=792,h=34,A=726,C=Math.floor(A*(y-2*h)/(m-2*h)),u=2;function R(e){const l=e.getBoundingClientRect().top,r=t=>{const o=t.getBoundingClientRect();return[o.top-l,o.bottom-l]},s=[...e.querySelectorAll(".acta-bloque")].map(r),i=t=>s.some(([o,n])=>t>o+1&&t<n-1),a=new Set;e.querySelectorAll(".acta-bloque, tr, figure, table, p, :scope > div, :scope > div > div").forEach(t=>{const[o,n]=r(t);for(const p of[o,n])i(p)||a.add(Math.round(p))});const d=[...e.querySelectorAll(".acta-salto")].map(t=>Math.round(r(t)[0]));return{cortes:[...a].sort((t,o)=>t-o),saltos:d}}function x(e,{cortes:l,saltos:r}){const s=[];let i=0;for(;i<e-2;){const a=i+C,d=r.find(o=>o>i+5&&o<=a);let t;if(d)t=d;else if(a>=e)t=e;else{const o=l.filter(n=>n>i+C*.4&&n<=a);t=o.length?o[o.length-1]:a}s.push([i,t]),i=t}return s}function _(e){const l=new TextEncoder,r=[],s=[];let i=0;const a=c=>{const g=typeof c=="string"?l.encode(c):c;r.push(g),i+=g.length},d=(c,g,f)=>{s[c]=i,a(`${c} 0 obj
${g}
`),f&&(a(`stream
`),a(f),a(`
endstream
`)),a(`endobj
`)};a(`%PDF-1.4
%âãÏÓ
`);const t=2+e.length*3,o=e.map((c,g)=>`${3+g*3} 0 R`).join(" ");d(1,"<< /Type /Catalog /Pages 2 0 R >>"),d(2,`<< /Type /Pages /Kids [${o}] /Count ${e.length} >>`),e.forEach((c,g)=>{const f=3+g*3,w=m-2*h,$=w*c.alto/c.ancho,b=l.encode(`q ${w.toFixed(2)} 0 0 ${$.toFixed(2)} ${h} ${(y-h-$).toFixed(2)} cm /Im0 Do Q`);d(f,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${m} ${y}] /Resources << /XObject << /Im0 ${f+2} 0 R >> >> /Contents ${f+1} 0 R >>`),d(f+1,`<< /Length ${b.length} >>`,b),d(f+2,`<< /Type /XObject /Subtype /Image /Width ${c.ancho} /Height ${c.alto} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${c.jpeg.length} >>`,c.jpeg)});const n=i;let p=`xref
0 ${t+1}
0000000000 65535 f 
`;for(let c=1;c<=t;c+=1)p+=`${String(s[c]).padStart(10,"0")} 00000 n 
`;return a(p),a(`trailer
<< /Size ${t+1} /Root 1 0 R >>
startxref
${n}
%%EOF
`),new Blob(r,{type:"application/pdf"})}const E=e=>{const l=atob(e.toDataURL("image/jpeg",.9).split(",")[1]),r=new Uint8Array(l.length);for(let s=0;s<l.length;s+=1)r[s]=l.charCodeAt(s);return r};async function D(){var r;const e=document.querySelector(".solo-impresion");if(!e)throw new Error("No hay acta para generar");const{toCanvas:l}=await S(async()=>{const{toCanvas:s}=await import("./es-hYI_QPOJ.js");return{toCanvas:s}},[],import.meta.url);e.classList.add("acta-captura");try{await((r=document.fonts)==null?void 0:r.ready),await Promise.all([...e.querySelectorAll("img")].map(t=>t.complete?null:new Promise(o=>t.onload=t.onerror=o)));const s=Math.ceil(e.scrollHeight),i=x(s,R(e)),a=await l(e,{pixelRatio:u,backgroundColor:"#ffffff",width:A,height:s,style:{position:"static",left:"0",top:"0",margin:"0"}}),d=i.map(([t,o])=>{const n=document.createElement("canvas");n.width=a.width,n.height=Math.max(1,Math.round((o-t)*u));const p=n.getContext("2d");return p.fillStyle="#fff",p.fillRect(0,0,n.width,n.height),p.drawImage(a,0,Math.round(t*u),n.width,n.height,0,0,n.width,n.height),{ancho:n.width,alto:n.height,jpeg:E(n)}});return _(d)}finally{e.classList.remove("acta-captura")}}export{D as pdfDelActa};
