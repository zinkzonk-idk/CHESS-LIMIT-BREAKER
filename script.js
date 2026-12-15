const pages=[...document.querySelectorAll('.page')];
const nav=[...document.querySelectorAll('.nav-link')];
function showPage(id){pages.forEach(p=>p.classList.toggle('active',p.id===id));nav.forEach(n=>n.classList.toggle('active',n.dataset.page===id));document.getElementById('mainNav').classList.remove('open');window.scrollTo({top:0,behavior:'smooth'});}
nav.forEach(n=>n.addEventListener('click',()=>showPage(n.dataset.page)));
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.go)));
document.getElementById('menuToggle').addEventListener('click',()=>document.getElementById('mainNav').classList.toggle('open'));

function fillBoard(el,size,decorative=false){el.innerHTML='';el.style.gridTemplateColumns=`repeat(${size},1fr)`;const symbols=['♜','♞','♝','♛','♚','♝','♞','♜'];for(let r=0;r<size;r++){for(let c=0;c<size;c++){const sq=document.createElement('div');sq.className=(r+c)%2===0?'light':'dark';if(decorative&&size===8&&((r===0)||(r===7))){sq.innerHTML=`<span>${symbols[c]}</span>`;}else if(decorative&&size===8&&(r===1||r===6)){sq.innerHTML='<span>♟</span>';}el.appendChild(sq);}}}
fillBoard(document.getElementById('heroBoard'),8,true);
const modeSelect=document.getElementById('modeSelect');
function updateMode(){const fusion=modeSelect.value==='fusion',size=fusion?12:8;document.getElementById('modeNote').textContent=fusion?'Fusion Mode combines available armies on a 12 × 12 board.':'Standard Army uses an 8 × 8 board. GD Streamers is a Standard Army.';document.getElementById('boardSize').textContent=`${size} × ${size}`;document.getElementById('armyRule').textContent=fusion?'Multiple armies':'One army';document.getElementById('boardModeLabel').textContent=fusion?'FUSION MODE':'STANDARD MODE';document.getElementById('boardDimensionLabel').textContent=`${size} × ${size}`;fillBoard(document.getElementById('largeBoard'),size);}
modeSelect.addEventListener('change',updateMode);document.getElementById('refreshBoard').addEventListener('click',updateMode);updateMode();

document.getElementById('createBlueprint').addEventListener('click',()=>{const name=document.getElementById('armyName').value.trim()||'Untitled Army';const theme=document.getElementById('armyTheme').value;const size=document.getElementById('armySize').value;document.getElementById('blueprintResult').innerHTML=`<strong>${escapeHtml(name)}</strong><br>${escapeHtml(theme)} theme · ${size} × ${size} board<br><span style="color:#c7f36b">Blueprint preview created locally.</span>`;});
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
document.getElementById('rosterSearch').addEventListener('input',e=>{const q=e.target.value.toLowerCase();document.querySelectorAll('.roster-card').forEach(card=>card.style.display=card.dataset.name.includes(q)?'':'none');});
