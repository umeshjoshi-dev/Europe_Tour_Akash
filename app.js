async function startBook(){
 const response=await fetch('articles.json'); const articles=(await response.json()).sort((a,b)=>a.number-b.number);
 const list=document.getElementById('article-list'), reader=document.getElementById('reader'), contents=document.getElementById('contents'), content=document.getElementById('article-content');
 document.getElementById('article-total').textContent=`एकूण ${articles.length} लेख`;
 const marathiNumber=n=>String(n).padStart(2,'0');
 function showList(){reader.hidden=true;contents.hidden=false;document.getElementById('home').scrollIntoView();}
 function showArticle(index){const a=articles[index];if(!a)return;contents.hidden=true;reader.hidden=false;document.getElementById('reader-count').textContent=`लेख ${marathiNumber(a.number)} / ${marathiNumber(articles.length)}`;
 const photos=(a.images||[]).map(src=>`<img src="${src}" alt="${a.title}">`).join('');
 const photoBlock=photos?`<div class="article-photos">${photos}</div>`:`<div class="photo-placeholder"><strong>या लेखाचे फोटो येथे जोडले जातील</strong>images/article-${marathiNumber(a.number)}/ या फोल्डरमध्ये फोटो ठेवा आणि articles.json मध्ये त्यांची नावे जोडा.</div>`;
 content.innerHTML=`<div class="article-kicker">लेख क्रमांक ${marathiNumber(a.number)} • ${a.country||'युरोप'}</div><h2>${a.title}</h2><p class="article-subtitle">${a.subtitle||''}</p><div class="article-rule"></div><div class="story">${a.body.map(p=>`<p>${p}</p>`).join('')}</div>${photoBlock}`;
 document.getElementById('previous-article').disabled=index===0;document.getElementById('next-article').disabled=index===articles.length-1;
 document.getElementById('previous-article').onclick=()=>showArticle(index-1);document.getElementById('next-article').onclick=()=>showArticle(index+1);reader.scrollIntoView({behavior:'smooth'});history.replaceState(null,'',`#lek-${a.number}`);
 }
 articles.forEach((a,i)=>{const link=document.createElement('a');link.className='article-link';link.href=`#lek-${a.number}`;link.innerHTML=`<span class="article-no">${marathiNumber(a.number)}</span><span><h3>${a.title}</h3><p>${a.country||'युरोप'}${a.subtitle?' • '+a.subtitle:''}</p></span>`;link.addEventListener('click',e=>{e.preventDefault();showArticle(i)});list.appendChild(link)});
 document.getElementById('back-to-list').onclick=showList;
 const match=location.hash.match(/^#lek-(\d+)$/);if(match){const idx=articles.findIndex(a=>a.number===Number(match[1]));if(idx>=0)showArticle(idx)}
}
startBook().catch(err=>{document.getElementById('article-list').textContent='लेख लोड करता आले नाहीत. कृपया वेबसाइट पुन्हा उघडा.';console.error(err)});