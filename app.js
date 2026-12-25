(async()=>{
const articles=await (await fetch('articles.json')).json(),book=document.getElementById('book');const $=id=>document.getElementById(id);
const pages=[],starts={};let flip=null,current=0,zoomSize=22;
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e}
function addPage(node){node.classList.add('page');pages.push(node)}
let cover=el('div');cover.dataset.density='hard';let coverImg=el('img','cover');coverImg.src='pages/page-1.jpg';coverImg.alt='पुस्तकाचे मुखपृष्ठ';cover.append(coverImg);addPage(cover);
const toc=el('div','toc'),tocInner=el('div','inner');tocInner.append(el('h2','', 'अनुक्रमणिका'));toc.append(tocInner);addPage(toc);
// Keep every original paragraph intact. Split long paragraphs into word-sized segments only for visual pagination.
const segments=[];
for(const a of articles){segments.push({article:a.number,kind:'heading',text:'लेख क्रमांक '+String(a.number).padStart(2,'0')+' • '+a.title});for(const p of a.paragraphs)segments.push({article:a.number,kind:'text',text:p});}
// Text measurement uses the same content width and typography as the visible pages.
const measure=el('div','page');measure.style.cssText='position:absolute;visibility:hidden;pointer-events:none;top:-10000px';const pageWidth=Math.min(420,Math.max(270,window.innerWidth<=700?window.innerWidth*0.92:420));measure.style.width=pageWidth+'px';measure.style.height=(pageWidth*594/420)+'px';const mi=el('div','inner');measure.append(mi);document.body.append(measure);
function measureFits(items){mi.replaceChildren();for(const x of items){let e=el(x.kind==='heading'?'h2':'p','',x.text);mi.append(e)}const children=[...mi.children];const last=children[children.length-1];return !last || last.getBoundingClientRect().bottom <= mi.getBoundingClientRect().bottom - 22}
function splitText(t,existing){const words=t.split(/(?<=\s)/u);let lo=1,hi=words.length,best=0;while(lo<=hi){const mid=(lo+hi)>>1;if(measureFits([...existing,{kind:'text',text:words.slice(0,mid).join('')}])){best=mid;lo=mid+1}else hi=mid-1}if(best===0){ // fallback for a single long token
let l=1,r=t.length,b=1;while(l<=r){let m=(l+r)>>1;if(measureFits([...existing,{kind:'text',text:t.slice(0,m)}])){b=m;l=m+1}else r=m-1}return [t.slice(0,b),t.slice(b)];}
return [words.slice(0,best).join(''),words.slice(best).join('')];}
function makeArticlePage(items,number){const pg=el('div'),inside=el('div','inner');for(const x of items)inside.append(el(x.kind==='heading'?'h2':'p','',x.text));inside.append(el('div','num',String(number).padStart(2,'0')));pg.append(inside);addPage(pg)}
let bucket=[],pageNum=3;
for(const seg of segments){if(seg.kind==='heading'&&bucket.length){makeArticlePage(bucket,pageNum++);bucket=[]}if(starts[seg.article]===undefined)starts[seg.article]=pages.length;
let remaining=seg.text;while(remaining){const candidate={...seg,text:remaining};if(measureFits([...bucket,candidate])){bucket.push(candidate);break}if(bucket.length){makeArticlePage(bucket,pageNum++);bucket=[];continue}const [part,rest]=splitText(remaining,bucket);if(!part || part===remaining && !measureFits([{...seg,text:part}])){bucket.push({...seg,text:remaining});makeArticlePage(bucket,pageNum++);bucket=[];break}bucket.push({...seg,text:part});makeArticlePage(bucket,pageNum++);bucket=[];remaining=rest;}}
if(bucket.length)makeArticlePage(bucket,pageNum++);measure.remove();
for(const a of articles){const b=el('button','',String(a.number).padStart(2,'0')+'  '+a.title);b.type='button';b.onclick=()=>go(starts[a.number]);tocInner.append(b)}
// A final blank page makes the last two-page spread look like a physical book.
if(pages.length%2===1)addPage(el('div'));
book.append(...pages);
function sync(){current=flip?flip.getCurrentPageIndex():current;$('counter').textContent='पान '+(current+1)+' / '+pages.length;$('prev').disabled=current<=0;$('next').disabled=current>=pages.length-1;}
function go(i){i=Math.max(0,Math.min(i,pages.length-1));if(flip)flip.flip(i);else{current=i;fallback();}}
function fallback(){book.replaceChildren(...pages.map((p,i)=>{p.style.display=i===current?'block':'none';return p}));sync()}
try{if(!window.St?.PageFlip)throw Error('Library unavailable');flip=new St.PageFlip(book,{width:420,height:594,size:'stretch',minWidth:270,maxWidth:650,minHeight:382,maxHeight:920,showCover:true,usePortrait:true,autoSize:true,drawShadow:true,flippingTime:620,mobileScrollSupport:true,swipeDistance:10000,disableFlipByClick:false});flip.loadFromHTML(pages);flip.on('flip',sync);flip.on('init',sync)}catch(e){flip=null;fallback()}
$('prev').onclick=()=>flip?flip.flipPrev():go(current-1);$('next').onclick=()=>flip?flip.flipNext():go(current+1);$('toc').onclick=()=>go(1);
// Explicit horizontal swipe recognizer for mobile. Vertical gestures remain available to the browser.
let sx=0,sy=0,tracking=false;book.addEventListener('touchstart',e=>{if(e.touches.length!==1)return;sx=e.touches[0].clientX;sy=e.touches[0].clientY;tracking=true},{passive:true});book.addEventListener('touchend',e=>{if(!tracking)return;tracking=false;const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>24&&Math.abs(dx)>Math.abs(dy)*1.3){if(dx<0)$('next').click();else $('prev').click()}},{passive:true});
document.addEventListener('keydown',e=>{if($('zoomview').classList.contains('active'))return;if(e.key==='ArrowRight')$('next').click();if(e.key==='ArrowLeft')$('prev').click()});
$('zoom').onclick=()=>{const v=$('zoomcontent');v.replaceChildren();const active=pages[current];const heading=active.querySelector('h2');if(heading)v.append(el('h2','',heading.textContent));for(const p of active.querySelectorAll('.inner p'))v.append(el('p','',p.textContent));if(!v.children.length)v.append(el('p','','या पानासाठी पुस्तकातील दृश्य पहा.'));$('zoomview').classList.add('active')};$('closezoom').onclick=()=>$('zoomview').classList.remove('active');$('larger').onclick=()=>{zoomSize=Math.min(36,zoomSize+2);$('zoomcontent').style.setProperty('--zoom-size',zoomSize+'px')};$('smaller').onclick=()=>{zoomSize=Math.max(16,zoomSize-2);$('zoomcontent').style.setProperty('--zoom-size',zoomSize+'px')};sync();
})();