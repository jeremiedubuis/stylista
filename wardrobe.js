// Look slots: model, bottom/style/color/print, top/style/color/print, bag, hair, eyewear, necklace, earrings, brooch, belt, shoes, shoe color.
const extras=Object.assign(new Image(),{src:'extras.webp?v=8'})
const accessories=[
 ['Sacs','Matelassé','Camel','Ébène'],
 ['Coiffure','Ruban','Pivoine','Diadème'],
 ['Lunettes','Rondes','Papillon','Aviateur'],
 ['Colliers','Perles','Chaîne','Pendentif'],
 ['Boucles','Perles fines','Créoles','Rubis'],
 ['Broches','Marguerite','Étoile jade','Étoile rose'],
 ['Ceintures','Prune','Cognac','Or']
]
function expand(l){const slots=l.length===4?[...l,...l.slice(1)]:[...l]
 while(slots.length<16)slots.push(0)
 if(slots.length===16)slots.push(0,1,1)
 if(slots.length===19)slots.push(0)
 if(slots.length===20)slots.push(slots[0]%5)
 return slots}
function accessory(c,row,n,x,y,w){
 if(row===3){
  c.drawImage(jewels,(n-1)*418,20,418,312,x-w/2,y,w,w*.72)
 }else c.drawImage(extras,(n-1)*418+6,row*418+6,406,406,x-w/2,y-w/2,w,w)
}
function draw(look,target=canvas(),show=false){
 target.motion=null
 const [f,b,bc,bp,t,tc,tp,bag,hair,glasses,chain,ears,pin,belt,style,color]=expand(look)
 const cut=sleeveCut[t]
 const upper=garment([f,cut,tc,tp])
 styleTop(upper.getContext('2d'),t,tc,tp)
 const ctx=target.getContext('2d')
 let lining
 if(b<2){
  garment([f,b,bc,bp],target)
  ctx.save()
  const edge=b?'M209 371 Q173 418 155 510 H357 Q339 418 303 371':'M209 371 Q171 410 155 510 H357 Q341 410 303 371'
  ctx.clip(new Path2D('M0 0 H512 V510 H0 Z '+edge+' Z'),'evenodd')
  ctx.clearRect(0,0,512,510)
  ctx.restore()
 }else{
  target.width=512;target.height=1024
  const legs=garment([f,0,0,0])
  ctx.drawImage(legs,0,951,512,73,0,951,512,73)
  lowerPiece(ctx,f,b,bc,bp)
  if(bag){lining=canvas();lining.width=512;lining.height=1024;lining.getContext('2d').drawImage(target,0,0)}
  // Both hands are isolated from the pink skirt, including the thumb gap.
  for(const sign of [-1,1]){
   ctx.save();ctx.translate(256,0);ctx.scale(sign,1)
   ctx.clip(new Path2D('M102 500 L122 500 L131 552 L124 575 L101 596 L99 588 L112 568 L113 550 L108 569 L100 575 Q95 533 102 500'))
   ctx.drawImage(legs,-256,0);ctx.restore()
  }
 }
 const sleeves=[
  'M0 0 H512 V514 H357 Q337 404 328 371 H184 Q177 415 155 514 H0 Z',
  'M0 0 H512 V515 H358 L350 473 L329 416 L320 370 H192 L183 416 L162 473 L154 515 H0 Z',
  'M0 0 H512 V515 H358 L357 480 Q331 395 326 371 H186 Q181 395 155 480 L154 515 H0 Z'
 ]
 ctx.save();ctx.clip(new Path2D(sleeves[cut]));ctx.drawImage(upper,0,0);ctx.restore()
 if(b>=2){ctx.save();ctx.translate(256,0);waistband(ctx,bc,bp);ctx.restore()}
 const x=256,y=100
 shoes(ctx,f,b,style,color)
 if(belt)ornament(ctx,6,belt,x,362,.78)
 if(pin)ornament(ctx,5,pin,x-48,229,.84)
 if(ears)ornament(ctx,4,ears,x,y+19,1)
 if(chain)accessory(ctx,3,chain,x,181,95)

 if(hair)accessory(ctx,1,hair,x+(hair===3?0:64),hair===3?41:55,hair===3?128:72)
 if(glasses)accessory(ctx,2,glasses,x,y,107)
 if(bag)carryBag(target,expand(look),show,upper,lining)
 else fitFigure(target,look[20])
 return target
}
let tab=2
const rooms=['Paris','Côte d’Azur','Berlin','Milan','Finale couture']
function category(n){tab=n;wardrobe()}
function wardrobe(){
 const [face,b,bc,bp,t,tc,tp]=state.look
 const j=state.job
 const level=j<0?Math.min(14,state.best.filter(s=>s>=2).length):j
 const room=Math.floor(level/3)
 scene.style.backgroundImage='url(room'+Math.min(room,3)+'.webp?v=8)'
 locationName.textContent=rooms[room]+' / '+(j<0?'Libre':'Niv. '+(j+1))
 const idx=tab===1?4:1
 const parts=[styles,tops,bottoms]
 for(const [i,button] of [...categories.children].entries())button.setAttribute('aria-pressed',i===tab)
 clothes.hidden=tab>=3;pieces.hidden=tab<3
 pieces.classList.toggle('shoes',tab===4)
 if(tab===4)return shoeRack(face,b)
 if(tab===3){
  pieces.replaceChildren()
  accessories.forEach(([label,...items],row)=>{
   const line=document.createElement('div')
   const title=document.createElement('h2')
   title.textContent=label
   choices(line,['Retirer',...items],7+row,(button,n,name)=>{
    if(!n){button.textContent='∅';return}
    const c=canvas();c.width=128;c.height=100
    if(row>=4)ornament(c.getContext("2d"),row,n,64,row===4?36:50,[1,1,1,1,.95,2,.9][row])
    else accessory(c.getContext('2d'),row,n,64,row===3?8:50,row===2?125:94)
    button.append(c)
   })
   pieces.append(title,line)
   if(!row&&state.look[7])carryControls()
  })
  return
 }
 shade.textContent=shades[state.look[idx+1]]
 printName.textContent=prints[state.look[idx+2]]
 choices(cuts,parts[tab],idx,(button,i,name)=>{
  const key=tab+'-'+i
  if(!samples.has(key)){
   const tile=canvas();tile.width=512;tile.height=tab===1?225:tab===2?655:855
   const c=tile.getContext('2d')
   const color=[0,4,3,7,5,2,1][i%7]
   if(tab!==2){
    const t=tab?i:sets[i]
    const top=garment([0,sleeveCut[t],color,0],canvas(),true)
    c.drawImage(top,0,0,512,210,0,0,512,210)
    c.save();c.translate(0,-160);styleTop(c,t,color,0);c.restore()
   }
   if(tab!==1){
    const offset=tab===2?-350:-160
    if(i<2)c.drawImage(garment([0,i,color,0],canvas(),true),0,210,512,645,0,370+offset,512,645)
    else{c.translate(0,offset);lowerPiece(c,0,i,color,0,true)}
   }
   samples.set(key,tile)
  }
  const src=samples.get(key),c=canvas();c.width=512;c.height=src.height
  c.getContext('2d').drawImage(src,0,0)
  button.append(c,name)
  button.title='Appliquer · '+name
  if(state.look[idx]===i)button.classList.add('visible')
  if(!tab&&sets[b]!==t){button.classList.remove('on');button.setAttribute('aria-pressed',false)}
 })
 browse.textContent='Voir tout · '+(state.look[idx]+1)+' / '+parts[tab].length
 choices(colors,shades,idx+1,(el,i)=>el.style.background='#'+palette[i])
 choices(patterns,prints,idx+2,(el,i)=>el.append(fabric(i,true)))
}
function cycle(step){
 change([(state.look[0]+step+names.length)%names.length,...state.look.slice(1)])
}
function spin(step){
 const current=state.look[tab===1?4:1]
 const count=cuts.children.length
 cuts.children[(current+step+count)%count].click()
}
model.onclick=e=>{
 const rect=model.getBoundingClientRect()
 const y=(e.clientY-rect.top)/rect.height
 category(y<.17?3:y<.35?1:y>.88?4:2)
}
function glint(){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 for(let i=0;i<8;i++){
  const star=document.createElement('i')
  star.textContent='✦'
  star.style.left=(35+30*Math.random())+'%'
  star.style.top=(28+50*Math.random())+'%'
  stage.append(star)
  star.animate([{opacity:0,transform:'scale(.3)'},{opacity:1,offset:.3},{opacity:0,transform:'translateY(-55px) scale(1.3)'}],{duration:570,delay:i*28}).onfinish=()=>star.remove()
 }
}
let startX
cuts.addEventListener('touchstart',event=>{startX=event.touches[0].clientX},{passive:true})
cuts.addEventListener('touchend',event=>{
 const delta=event.changedTouches[0].clientX-startX
 if(Math.abs(delta)>36)spin(delta<0?1:-1)
})

function browseCuts(){
 popup('<h1>'+['Tenues','Hauts','Bas'][tab]+'</h1><div class="grid"></div>')
 for(const item of cuts.children){
  const button=document.createElement('button'),c=canvas(),src=item.firstChild
  button.className='tile'+(item.classList.contains('on')?' on':'')
  c.width=src.width;c.height=src.height;c.getContext('2d').drawImage(src,0,0)
  button.append(c,item.textContent)
  button.onclick=()=>{item.click();modal.close()}
  modal.querySelector('.grid').append(button)
 }
}
