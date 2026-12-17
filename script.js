const paths = {
  heart:'M20.5 5.5a5.4 5.4 0 0 0-7.7 0L12 6.3l-.8-.8a5.4 5.4 0 0 0-7.7 7.7L12 21l8.5-7.8a5.4 5.4 0 0 0 0-7.7Z',
  calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM7 3v4m10-4v4M3 10h18M7 14h2m4 0h2M7 17h2',
  pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  down:'M6 9l6 6 6-6',search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0Zm-2 6 6 6',
  All:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  Nature:'M2 20 10 5l5 9 3-5 5 11ZM7 11l3 2 3-2',
  'Food & drink':'M3 3v6q3 5 6 0V3M6 3v18M19 21V3q-5 3-5 11h5',
  Culture:'M2 8l10-5 10 5H2Zm3 3v7m5-7v7m4-7v7m5-7v7M2 21h20',
  Markets:'M3 8h18l-1 13H4ZM8 10V6a4 4 0 0 1 8 0v4',
  Walks:'M16 4a2 2 0 1 1-4 0 2 2 0 1 1 4 0M5 12l2-4 5-1 4 5h4m-8-5-2 7 5 3 1 5M9 17l-4 5',
  close:'M5 5l14 14M19 5 5 19'
}
const icon=(key,n=18)=>`<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[key]}"/></svg>`
const $=s=>document.querySelector(s)
document.querySelectorAll('[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon,i.dataset.icon==='down'?15:20))
const dialog=$('dialog'), grid=$('#grid'), query=$('#query'), city=$('#city')
const categories=['All','Nature','Food & drink','Culture','Markets','Walks']
let page='Explore', category='All'
function read(key){
  try{return JSON.parse(localStorage.getItem('zuri:'+key)||'[]').filter(id=>places.some(p=>p.id===id))}
  catch{return []}
}
const saved=read('saved'), day=read('day')
function persist(){
  try{localStorage.setItem('zuri:saved',JSON.stringify(saved));localStorage.setItem('zuri:day',JSON.stringify(day))}
  catch{$('#results').textContent='Changes will last until you close this page.'}
}
function toggle(list,id){
  if(list.includes(id))list.splice(list.indexOf(id),1)
  else list.push(id)
}
const time=m=>[m>=60?Math.floor(m/60)+' hr':'',m%60?m%60+' min':''].filter(Boolean).join(' ')
const meta=p=>`<span class="meta">${icon('pin',15)}${p.city} <b>·</b> ${p.category} <b>·</b> ${time(p.minutes)}</span>`
function render(){
  const exploring=page==='Explore'
  $('#hero').hidden=$('#categories').hidden=!exploring
  $('#bar').hidden=exploring
  $('#heading').textContent=page
  $('#generate').hidden=page!=='My day'
  document.querySelectorAll('nav button').forEach(b=>{
    if(b.dataset.page===page)b.setAttribute('aria-current','page')
    else b.removeAttribute('aria-current')
  })
  document.querySelectorAll('#categories button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===category))
  const term=query.value.trim().toLowerCase()
  const list=exploring?places.filter(p=>(!city.value||city.value===p.city)&&(category==='All'||category===p.category)&&
    [p.name,p.city,p.category,p.description].join(' ').toLowerCase().includes(term)):
    (page==='Saved'?saved:day).map(id=>places.find(p=>p.id===id))
  let message=''
  if(!list.length)message=exploring?'No matches. <button id="reset">Clear filters</button>':
    page==='Saved'?'Tap a heart to save a place. <button id="reset">Explore</button>':'Add a place or choose Plan a day for a suggested route. <button id="reset">Explore</button>'
  else if(page==='My day')message=time(list.reduce((sum,p)=>sum+p.minutes,0))+' of visits, plus travel time. <button id="clear">Clear day</button>'
  else if(exploring&&(term||city.value||category!=='All'))message=list.length+' '+(list.length===1?'place':'places')+' <button id="reset">Clear filters</button>'
  $('#results').innerHTML=message
  grid.innerHTML=list.map((p,i)=>`<article>
    <button class="open" data-open="${p.id}"><span class="photo"><img src="images/${p.id}.webp" alt="" loading="${i<3?'eager':'lazy'}"></span>
    <span class="name">${page==='My day'?i+1+'. ':''}${p.name}</span>${meta(p)}</button>
    <button class="round" data-save="${p.id}" aria-label="Save ${p.name}" aria-pressed="${saved.includes(p.id)}">${icon('heart',21)}</button>
    </article>`).join('')
}
function navigate(target){
  page=target;render();window.scrollTo(0,0)
}
const closeButton=`<button class="round" aria-label="Close" data-close>${icon('close')}</button>`
function details(p){
  const location=encodeURIComponent(p.map+(p.map.includes(p.city)?'':', '+p.city)+', Rwanda')
  dialog.innerHTML=`<img alt="" src="images/${p.id}.webp">${closeButton}<div class="body">
    <h2 id="title">${p.name}</h2>${meta(p)}<p>${p.description}</p>
    <div class="actions"><button class="primary" data-day="${p.id}">${day.includes(p.id)?'Remove from my day':'Add to my day'}</button>
    <button class="secondary" data-save="${p.id}" aria-pressed="${saved.includes(p.id)}">${icon('heart')}${saved.includes(p.id)?'Saved':'Save'}</button></div>
    <div class="maps"><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${location}">Google Maps ↗</a>
    <a target="_blank" rel="noopener" href="https://maps.apple.com/?q=${location}">Apple Maps ↗</a></div></div>`
  if(!dialog.open)dialog.showModal()
}
function plan(){
  dialog.innerHTML=`<div class="body">${closeButton}<h2 id="title">Plan a day</h2>
    <p>Pick a three-stop route.${day.length?' This will replace your current day.':''}</p>
    <select id="route" aria-label="Route"><option>Kigali · Coffee, crafts and sunset</option><option>Kigali · A morning outdoors</option><option>Rwamagana · Market, lunch and lake</option></select>
    <button class="primary" id="apply">Use this route</button></div>`
  $('#route').selectedIndex=city.value==='Rwamagana'?2:0
  dialog.showModal()
}
$('#categories').innerHTML=categories.map(c=>`<button data-category="${c}">${icon(c)}${c}</button>`).join('')
query.oninput=city.onchange=render
$('#search').onsubmit=e=>{e.preventDefault();query.blur();render();$('#categories').scrollIntoView({block:'start'})}
document.addEventListener('click',e=>{
  if(e.target===dialog){dialog.close();return}
  const b=e.target.closest('button')
  if(!b)return
  const d=b.dataset
  if(d.page)navigate(d.page)
  if(d.category){category=d.category;render()}
  if(d.open)details(places.find(p=>p.id===d.open))
  if(d.close!==undefined)dialog.close()
  if(d.save){
    toggle(saved,d.save);render();persist()
    if(dialog.open){details(places.find(p=>p.id===d.save));dialog.querySelector('[data-save]').focus()}
    else grid.querySelector('[data-save="'+d.save+'"]')?.focus({preventScroll:true})
  }
  if(d.day){toggle(day,d.day);dialog.close();render();persist()}
  if(b.id==='reset'){city.value=query.value='';category='All';navigate('Explore');$('#categories').scrollLeft=0}
  if(b.id==='generate')plan()
  if(b.id==='apply'){
    const routes=[['coffee','art','skyline'],['woods','market','coffee'],['produce','food','lake']]
    day.splice(0,day.length,...routes[$('#route').selectedIndex]);dialog.close();render();persist()
  }
  if(b.id==='clear'){day.length=0;render();persist()}
})
render()
