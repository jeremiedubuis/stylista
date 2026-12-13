// Look slots: model, bottom/style/color/print, top/style/color/print, bag, hair, eyewear, necklace, earrings, brooch, belt, shoes, shoe color.
const extras=Object.assign(new Image(),{src:'extras.webp?v=8'})
const tops=['Manches ballon','Col montant','Blazer']
const bottoms=['Jupe midi','Jupe longue','Pantalon']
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
 return slots}
function accessory(c,row,n,x,y,w){
 if(row===3){
  c.drawImage(jewels,(n-1)*418,20,418,312,x-w/2,y,w,w*.72)
 }else c.drawImage(extras,(n-1)*418+6,row*418+6,406,406,x-w/2,y-w/2,w,w)
}
function draw(look,target=canvas(),show=false){
 target.motion=null
 const [f,b,bc,bp,t,tc,tp,bag,hair,glasses,chain,ears,pin,belt,style,color]=expand(look)
 garment([f,b,bc,bp],target)
 const ctx=target.getContext('2d')
 let upper=target
 if(t!==b||tc!==bc||tp!==bp){
  upper=garment([f,t,tc,tp])
  // The three silhouettes share the same belt line and wrist height.
  // Cut away the original sleeves along the edge of the lower garment.
  const skirt=[
   'M209 371 Q171 410 155 510 H357 Q341 410 303 371',
   'M209 371 Q173 418 155 510 H357 Q339 418 303 371',
   'M201 371 Q170 412 154 510 H358 Q342 412 311 371'
  ]
  ctx.save()
  ctx.clip(new Path2D('M0 0 H512 V510 H0 Z '+skirt[b]+' Z'),'evenodd')
  ctx.clearRect(0,0,512,510)
  ctx.restore()
  // Keep the jacket pockets with the jacket when wearing a matching suit.
  const sleeves=[
   'M0 0 H512 V514 H357 Q337 404 328 371 H184 Q177 415 155 514 H0 Z',
   'M0 0 H512 V515 H358 L350 473 L329 416 L320 370 H192 L183 416 L162 473 L154 515 H0 Z',
   'M0 0 H512 V515 H358 L357 480 Q331 395 326 371 H186 Q181 395 155 480 L154 515 H0 Z'
  ]
  ctx.save()
  ctx.clip(new Path2D(t===2&&b===2?
   'M0 0 H512 V515 H358 L356 480 Q278 518 256 448 Q234 518 156 480 L154 515 H0 Z':sleeves[t]))
  ctx.drawImage(upper,0,0)
  ctx.restore()
 }
 const x=256,y=100
 shoes(ctx,f,b,style,color)
 if(belt)ornament(ctx,6,belt,x,362,.78)
 if(pin)ornament(ctx,5,pin,x-48,229,.84)
 if(ears)ornament(ctx,4,ears,x,y+19,1)
 if(chain)accessory(ctx,3,chain,x,181,95)

 if(hair)accessory(ctx,1,hair,x+(hair===3?0:64),hair===3?41:55,hair===3?128:72)
 if(glasses)accessory(ctx,2,glasses,x,y,107)
 if(bag)carryBag(target,expand(look),show,upper)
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
  const key=face*3+i
  if(!samples.has(key))samples.set(key,garment([face,i,[0,4,3][i],0],canvas(),true))
  const src=samples.get(key)
  const c=canvas();c.width=512;c.height=tab===1?225:tab===2?655:855
  c.getContext('2d').drawImage(src,0,tab===2?-190:0)
  button.append(c,name)
  button.title='Appliquer · '+name
  if(state.look[idx]===i)button.classList.add('visible')
  if(!tab&&b!==t){button.classList.remove('on');button.setAttribute('aria-pressed',false)}
 })
 choices(colors,shades,idx+1,(el,i)=>el.style.background='#'+palette[i])
 choices(patterns,prints,idx+2,(el,i)=>el.append(fabric(i,true)))
}
function cycle(step){
 change([(state.look[0]+step+names.length)%names.length,...state.look.slice(1)])
}
function spin(step){
 const current=state.look[tab===1?4:1]
 cuts.children[(current+step+3)%3].click()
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
