const paths={
 shoe:'M3 7L7 9Q10 10 12 6L16 12L21 14Q23 15 22 19H2ZM2 16H22M12 11L15 9M14 13L17 11',
 shirt:'M8 3Q12 10 16 3L22 7 19 12 17 11V21H7V11L5 12 2 7Z',
 skirt:'M7 3H17L18 8 22 20Q12 23 2 20L6 8ZM6 7H18M10 8L8 20M14 8L16 20',
 bag:'M4 8H20L22 21H2ZM8 10V6A4 4 0 0 1 16 6V10',
 hanger:'M10 6a2.3 2.3 0 1 1 3 2.2L12 10 2 17q-1 2 2 2h16q3 0 2-2L12 10',
 cup:'M6 3h12v5q0 7-6 7T6 8zM6 5H2q0 7 6 7m10-7h4q0 7-6 7m-4 3v5m-5 1h10',
 book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
 star:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2q-2 1-2 3m0 3v.2',
 undo:'M3 10h11a6 6 0 0 1 0 12h-2M9 4l-6 6 6 6',
 redo:'M21 10H10a6 6 0 0 0 0 12h2M15 4l6 6-6 6',
 zoom:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0m-2 6 6 6M6 10h8m-4-4v8',
 user:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21q0-7 8-7t8 7',
 shuffle:'M2 5h3c6 0 8 14 14 14h3m-4-4 4 4-4 4M2 19h3q2 0 4-3m6-9q1-2 4-2h3m-4-4 4 4-4 4',
 spark:'M10 4Q10 13 2 13q8 0 8 9 0-9 8-9-8 0-8-9M19 1v8m-4-4h8'
}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'
document.querySelectorAll('[data-i]').forEach(b=>b.insertAdjacentHTML('afterbegin',icon(b.dataset.i)))
const names=['Inès','Mei','Leïla','Anjali','Lou','Alma','Awa','Clara','Yuna']
const styles=['Robe midi','Robe longue','Tailleur']
const shades=['Framboise','Corail','Abricot','Émeraude','Azur','Lavande','Ivoire','Noir']
const palette=['d32660','ed5548','ffb978','188572','518cca','a383d8','fff3db','342c38']
const prints=['Uni','Pois','Rayures','Fleurs','Carreaux','Étoiles']
// Each brief accepts several combinations. The cast never affects the score.
const jobs=[
 ['Paris en fleurs','Jupe midi · Rose ou lilas · Fleurs',[0],[0,5],[3]],
 ['Nuit à l’Opéra','Jupe longue · Noir ou bleu · Étoiles',[1],[7,4],[5]],
 ['Rive gauche','Pantalon · Tons chauds · Rayures',[2],[0,1,2],[2]],
 ['Goûter rétro','Jupe · Ivoire ou corail · Pois',[0,1],[6,1],[1]],
 ['Galerie moderne','Pantalon · Noir ou ivoire · Géométrie',[2],[7,6],[2,4]],
 ['Bal des jardins','Jupe longue · Vert ou lilas · Fleurs',[1],[3,5],[3]],
 ['Week-end à Nice','Jupe midi ou pantalon · Bleu · Rayures',[0,2],[4],[2]],
 ['Soleil levant','Jupe midi · Abricot ou corail · Uni',[0],[2,1],[0]],
 ['Minuit à Paris','Jupe longue ou pantalon · Noir ou vert · Étoiles',[1,2],[7,3],[5]],
 ['Café crème','Jupe midi · Tons clairs · Carreaux',[0],[6,2,5],[4]],
 ['Premier rang','Pantalon · Rose ou violet · Pois',[2],[0,5],[1]],
 ['Grand final','Jupe longue · Rouge ou rose · Uni',[1],[1,0],[0]],
 ['Danse de printemps','Ballerines · Boucles · Broche',[1],[1,2,3],[1,2,3]],
 ['Street style','Baskets · Lunettes · Ceinture',[3],[1,2,3],[1,2,3]],
 ['Collection capsule','Mocassins · Sac · Collier',[2],[1,2,3],[1,2,3]]
]
function goals(j){
 return [[14,11,12],[14,9,13],[14,7,10]][j-12]||[1,2,3]
}
function matches(j,i){
 return jobs[j][i+2].includes(state.look[goals(j)[i]])
}
function art(name){return Object.assign(new Image(),{src:name+'.webp?v=8'})}
const outfits=art('outfits'),portraits=art('portraits'),jewels=art('jewels'),shoeArt=art('shoes')
const images=[outfits,portraits,jewels,shoeArt]
// Portrait crop, horizontal face centre and chin on the original sheet.
const heads=[
 [0,5,442,399,224,389],[450,0,350,409,628,392],[810,0,444,410,1040,393],
 [40,410,345,410,220,807],[397,425,434,395,623,811],[832,415,417,410,1040,806],
 [0,832,445,415,220,1224],[409,840,438,411,626,1220],[850,838,404,415,1051,1224]
]
const skinTones=[[244,188,135],[252,205,167],[241,168,95],[205,138,88],[253,210,171],[239,172,121],[159,97,62],[253,205,165],[253,209,171]]
function portrait(ctx,face){
 const [x,y,w,h,axis,chin]=heads[face]
 const scale=.393
 ctx.drawImage(portraits,x,y,w,h,256-(axis-x)*scale,158-(chin-y)*scale,w*scale,h*scale)
 if(face===6)ctx.clearRect(331,72,30,85)
 if(face===7)ctx.clearRect(156,0,31,69)
}
const canvas=()=>document.createElement('canvas')
function fabric(n,preview=false){
 const c=canvas(),x=c.getContext('2d',{willReadFrequently:true})
 c.width=c.height=64
 if(preview){x.fillStyle='#efefe9';x.fillRect(0,0,64,64)}
 x.fillStyle=x.strokeStyle=preview?'#424446':'#fff'
 if(n===0&&preview){x.beginPath();x.arc(32,32,14,0,7);x.moveTo(22,42);x.lineTo(42,22);x.lineWidth=2;x.stroke()}
 for(let i=0;i<64;i+=32){
  if(n===2||n===4)x.fillRect(i+6,0,n===2?6:8,64)
  if(n===4){x.globalAlpha=.6;x.fillRect(0,i+6,64,8)}
  for(let j=0;j<64;j+=32){
   x.save();x.translate(i+16,j+16)
   if(n===1){x.beginPath();x.arc(0,0,5,0,7);x.fill()}
   if(n===3||n===5){
    for(let k=0;k<5;k++){
     x.rotate(2*Math.PI/5);x.beginPath()
     if(n===3)x.ellipse(0,-7,3.8,5,0,0,7)
     else{x.moveTo(-4,0);x.lineTo(0,-12);x.lineTo(4,0)}
     x.fill()
    }
   }
   x.restore()
  }
 }
 return c
}
const samples=new Map()
const fabrics=prints.map((_,i)=>fabric(i))
function garment([face,cut,color,print],target=canvas(),sample=false){
 const ctx=target.getContext('2d',{willReadFrequently:true})
 target.width=512;target.height=1024
 ctx.drawImage(outfits,[307,769,1233][cut]-218,146,436,878,38,146,436,878)
 ctx.clearRect(0,146,234,25);ctx.clearRect(279,146,233,25)
 const data=ctx.getImageData(0,0,512,1024),d=data.data
 const rgb=palette[color].match(/../g).map(s=>parseInt(s,16))
 const pattern=fabrics[print].getContext('2d',{willReadFrequently:true}).getImageData(0,0,64,64).data
 for(let i=0;i<d.length;i+=4){
  if(!d[i+3])continue
  const y=i>>11,x=(i>>2)%512,r=d[i],g=d[i+1],b=d[i+2]
  const chroma=[b-g,b-r,g-r][cut]
  const skin=y<185&&Math.abs(x-256)<23||y>315&&y<600&&Math.abs(x-256)>75||y>830&&cut===0||y>950
  if(!sample&&skin&&r>g+18&&g>b+14&&g>85){
   for(let k=0;k<3;k++)d[i+k]*=skinTones[face][k]/[254,206,161][k]
  }
  const amount=y<160?0:Math.min(1,Math.max(0,(chroma-2)/[13,20,16][cut]))
  if(sample)d[i+3]*=amount
  if(!amount)continue
  const light=(r*.3+g*.55+b*.15)/[104,72,61][cut]
  const ink=pattern[((y%64)*64+((x+Math.round(4*Math.sin(y/38)))%64))*4+3]/255
  for(let k=0;k<3;k++){
   let base=rgb[k],v=light<1?base*light:base+(255-base)*Math.min(1,(light-1)*.52)
   v+=( (color===6?80:255)-v)*ink*.63
   d[i+k]+=(v-d[i+k])*amount
  }
 }
 ctx.putImageData(data,0,0)
 if(!sample){portrait(ctx,face);return target}
 const crop=canvas();crop.width=512;crop.height=855
 crop.getContext('2d',{willReadFrequently:true}).drawImage(target,0,-160)
 return crop
}
let state={look:[0,0,0,0,1,7,0,3,0,0,2],job:0,best:[],saved:[]},db
const past=[],future=[]
function offline(){warning.textContent='Sauvegarde indisponible sur ce navigateur. Partie temporaire.'}
function save(){
 if(!db)return
 try{
  const tx=db.transaction('atelier','readwrite')
  tx.onabort=offline
  tx.objectStore('atelier').put(state,'partie')
  tx.commit?.()
 }catch{offline()}
}
async function start(){
 await Promise.all([...images,extras,handArt].map(i=>i.decode()))
 try{
  const req=indexedDB.open('stylista',1)
  req.onupgradeneeded=()=>req.result.createObjectStore('atelier')
  db=await new Promise((ok,fail)=>{req.onsuccess=()=>ok(req.result);req.onerror=fail})
  const read=db.transaction('atelier').objectStore('atelier').get('partie')
  state=await new Promise((ok,fail)=>{read.onsuccess=()=>ok(read.result||state);read.onerror=fail})
 }catch{offline()}
 state.look=expand(state.look)
 state.saved=state.saved.map(expand)
 render();document.body.classList.add("ready")
}
function choices(el,items,index,decorate){
 el.replaceChildren()
 items.forEach((name,i)=>{
  const b=document.createElement('button')
  b.title=name;b.setAttribute('aria-label',name)
  b.setAttribute('aria-pressed',state.look[index]===i)
  if(state.look[index]===i)b.className='on'
  b.onclick=()=>{change(state.look.map((v,j)=>j===index||(!tab&&j===index+3)?i:v));el.children[i].focus({preventScroll:true})}
  decorate(b,i,name);el.append(b)
 })
}
function render(){
 const [face,cut,color,print]=state.look,j=state.job
 stars.innerHTML=icon('star')+state.best.reduce((a,b)=>a+(b||0),0)
 who.textContent=names[face];shade.textContent=shades[color];printName.textContent=prints[print]
 undo.disabled=!past.length;redo.disabled=!future.length
 brief.innerHTML=j<0?'<small>Atelier libre</small><b>Carte blanche</b><span>Choisir un défi →</span>':
 '<small>Mission '+String(j+1).padStart(2,'0')+' / 15</small><b>'+jobs[j][0]+'</b><label>Objectifs'+(j<12?' du bas':' de style')+'</label><span>'+jobs[j][1].split(' · ').map((v,i)=>'<em class="'+(matches(j,i)?'met':'')+'">'+v+'</em>').join('')+'</span><footer>'+jobs.map((_,i)=>'<u class="'+(i===j?'here':state.best[i]>=2?'won':'')+'"></u>').join('')+'</footer>'
 go.innerHTML=icon('spark')+(j<0?'Ajouter à l’album':'Sur le podium')
 draw(state.look,model)
 wardrobe()
}
function update(){save();render()}
function change(look){
 if(String(look)===String(state.look))return
 past.push(state.look);future.length=0;state.look=look;update();glint()
}
function back(){if(past.length){future.push(state.look);state.look=past.pop();update()}}
function forward(){if(future.length){past.push(state.look);state.look=future.pop();update()}}
function randomize(){change([state.look[0],...[3,8,6,3,8,6,4,4,4,4,4,4,4,4,8,6,2,3,3].map(n=>Math.floor(Math.random()*n))])}
function popup(html){
 document.querySelector('#body').innerHTML=html
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
function atelier(){modal.close();scene.classList.remove('closeup');window.scrollTo(0,0)}
function casting(){
 popup('<h1>Mannequins</h1><div class="grid"></div>')
 names.forEach((name,i)=>{
  const b=document.createElement('button');b.className='tile'
  b.append(draw([i,...state.look.slice(1)]),name)
  b.onclick=()=>{change([i,...state.look.slice(1)]);modal.close()}
  modal.querySelector('.grid').append(b)
 })
}
function selectJob(j){state.job=j;update();atelier()}
function missions(){
 popup('<small>Tour de mode</small><h1>Mon parcours</h1><p>Deux étoiles pour passer au défi suivant.</p><button class="primary" onclick="selectJob(-1)">Création libre</button>'+
 rooms.map((room,r)=>'<div class="city" style="background-image:linear-gradient(90deg,#091c20ca,transparent),url(room'+Math.min(r,3)+'.webp?v=8)">'+room+'</div>'+
 jobs.slice(3*r,3*r+3).map(([name],n)=>{
  const i=3*r+n,locked=i&&!(state.best[i-1]>=2)
  return '<button class="list" onclick="selectJob('+i+')" '+(locked?'disabled':'')+'>'+(i+1)+'. '+name+'<span>'+(locked?'Verrouillé':'★'.repeat(state.best[i]||0)||'Jouer')+'</span></button>'
 }).join('')).join(''))
}
function present(){
 const {job:j,look}=state
 const checks=j<0?[]:jobs[j].slice(2).map((allowed,i)=>matches(j,i))
 const score=checks.filter(Boolean).length
 if(j>=0)state.best[j]=Math.max(score,state.best[j]||0)
 if(!state.saved.some(l=>String(l)===String(look)))state.saved.unshift(look)
 update()
 popup('<small>Création enregistrée</small><h1>'+(j<0?'Dans ton album':score===3?'Bravo ! ★★★':score===2?'Défi réussi ! ★★':'Encore un essai ?')+'</h1><div class="show"></div>'+
 checks.map((ok,i)=>'<div class="list">'+(ok?'✓ ':'✧ ')+(j<12?['Coupe','Couleur','Motif']:jobs[j][1].split(' · '))[i]+'<span>'+(ok?'Validé':j>=12?'À ajouter':jobs[j][i+2].map(n=>[bottoms,shades,prints][i][n]).join(' ou '))+'</span></div>').join('')+
 '<p></p>'+(score>=2&&j<jobs.length-1?'<button class="primary" onclick="selectJob('+(j+1)+')">'+((j+1)%3?'Défi suivant':(j===11?'Finale couture':'Nouvel atelier · '+rooms[(j+1)/3]))+' →</button>':score>=2||j<0?'<button class="primary" onclick="album()">Voir ma collection</button>':'')+
 '<button class="list" onclick="modal.close()">Retoucher la création</button>')
 modal.querySelector('.show').append(draw(look,canvas(),true))
}
let observer
function album(){
 observer?.disconnect()
 observer=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
   const b=entry.target
   observer.unobserve(b)
   const c=canvas();c.width=100;c.height=200
   c.getContext("2d").drawImage(draw(state.saved[b.dataset.index]),0,0,100,200)
   b.prepend(c)
  }
 },{root:modal,rootMargin:"180px"})
 popup('<h1>Mon album</h1>'+(state.saved.length?'<p>Choisis un modèle à retoucher.</p><button class="primary" onclick="runway(0)">Lancer le défilé</button><div class="grid"></div>':'<p>Présente ta première création pour la retrouver ici.</p>'))
 state.saved.forEach((look,i)=>{
  const b=document.createElement('button');b.className='tile'
  b.dataset.index=i;b.append(names[look[0]])
  b.style.minHeight="202px";observer.observe(b)
  b.onclick=()=>{change(look);atelier()}
  modal.querySelector('.grid').append(b)
 })
}
function runway(i){
 const look=state.saved[i]
 popup('<small>Défilé · '+(i+1)+' / '+state.saved.length+'</small><h1>'+names[look[0]]+'</h1><div class="show"></div><p>'+[tops[look[4]],bottoms[look[1]],shades[look[2]],prints[look[3]]].join(' · ')+'</p><button class="primary" onclick="'+(i+1<state.saved.length?'runway('+(i+1)+')">Passage suivant':'album()">Retour à l’album')+'</button>')
 modal.querySelector('.show').append(draw(look,canvas(),true))
}
function help(){
 popup('<h1>Bienvenue !</h1><p>Compose une tenue en suivant le thème. Chaque critère vaut une étoile. Deux étoiles ouvrent le défi suivant. Vise les 45 étoiles !</p><p>Touche la silhouette pour sélectionner une pièce ou le prénom pour changer de mannequin. Les douze premiers défis portent sur le bas. Pour la finale, associe chaussures et accessoires. Utilise Tenues pour assortir les deux pièces, puis personnalise le haut et les accessoires. Un nouvel atelier s’ouvre tous les trois niveaux.</p><p>Dans Accessoires, choisis un sac puis son porté, son côté à l’écran sa position et la pose de la main. Dans Parcours, choisis Création libre pour créer sans consigne. Présente tes tenues pour préparer ton défilé dans l’album.</p><p>Ta partie reste dans ce navigateur sur cet appareil.</p><button class="primary" onclick="modal.close()">À moi de jouer</button>')
}
start().catch(()=>warning.textContent='Impossible de charger les illustrations. Recharge la page.')
