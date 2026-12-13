// Look slots: model, bottom/style/color/print, top/style/color/print, bag, hair, eyewear, necklace.
const extras=Object.assign(new Image(),{src:'extras.webp'})
const tops=['Manches ballon','Col montant','Blazer']
const bottoms=['Jupe midi','Jupe longue','Pantalon']
const accessories=[
 ['Sacs','Matelassé','Camel','Ébène'],
 ['Coiffure','Ruban','Pivoine','Diadème'],
 ['Lunettes','Rondes','Papillon','Aviateur'],
 ['Colliers','Perles','Chaîne','Pendentif']
]
function expand(l){return l.length===4?[...l,...l.slice(1),0,0,0,0]:l}
const eyes=[[256,96],[259,86],[256,89],[246,95],[247,102],[251,103],[246,105],[243,98],[247,103]]
function accessory(c,row,n,x,y,w){
 if(row===3){
  c.save()
  c.translate(x,y);c.scale(w/100,w/100)
  for(let i=0;i<=36;i++){
   const a=Math.PI*i/36
   c.beginPath()
   c.arc(48*Math.cos(a),(n===3?72:40)*Math.sin(a),n===1?4:2.6,0,7)
   c.fillStyle=n===1?'#fff9e6':'#f6cf75'
   c.strokeStyle='#503e2855';c.fill();c.stroke()
  }
  if(n===3){c.fillStyle='#187976';c.strokeStyle='#ebcc79';c.lineWidth=3;c.beginPath();c.ellipse(0,81,8,13,0,0,7);c.fill();c.stroke()}
  c.restore();return
 }
 c.drawImage(extras,(n-1)*400,row*400,400,400,x-w/2,y-w/2,w,w)
}
function draw(look,target=canvas()){
 const [f,b,bc,bp,t,tc,tp,bag,hair,glasses,chain]=expand(look)
 garment([f,b,bc,bp],target)
 const ctx=target.getContext('2d')
 if(t!==b||tc!==bc||tp!==bp){
  const upper=garment([f,t,tc,tp])
  // Keep the entire upper silhouette and sleeves. Follow each forearm to the cuff.
  const waist=f===2?341:350
  const spread=f===2?87:65
  // Align sleeves to the hands of the lower layer at the wrist.
  const cuff=b===2?513:500
  const side=upper.getContext('2d').getImageData(0,waist,512,cuff-waist)
  const base=ctx.getImageData(0,waist,512,cuff-waist)
  const centers=[[-2,-1,-1],[0,2,3],[0,1,1],[-3,-2,1],[-1,-3,-5],[-3,-2,0],[-3,-1,-2],[-5,-2,2],[-1,-1,2]][f]
  const radius=[34,33,33,34,33,34,33,34,34][f]
  for(let y=0;y<cuff-waist;y++){
   const k=y/(cuff-waist)
   for(let x=0;x<512;x++){
    const dx=x-256-centers[b]*4
    const edge=spread+10+k*(radius*4-spread-32)
    if(Math.abs(dx)<edge)continue
    const shift=Math.round(k*(centers[t]-centers[b])*4)
    const i=4*(512*y+x),u=i+4*shift
    let mix=Math.min(1,(cuff-waist-y)/10)
    // Keep the skirt out of the sleeve cutout.
    if(t===0&&b!==0&&side.data[u+2]>side.data[u+1]+6)mix=0
    if(b===0&&t!==0&&base.data[i+2]>base.data[i+1]+6&&!side.data[u+3])mix=0
    for(let n=0;n<4;n++)base.data[i+n]+=(side.data[u+n]-base.data[i+n])*mix
   }
  }
  ctx.putImageData(base,0,waist)
  ctx.clearRect(0,0,512,waist)
  ctx.drawImage(upper,0,0,512,waist,0,0,512,waist)
 }
 const [x,y]=eyes[f]
 if(chain)accessory(ctx,3,chain,x,180,105)
 if(bag)accessory(ctx,0,bag,405,625,184)
 if(hair)accessory(ctx,1,hair,x+(hair===3?0:64),hair===3?41:55,hair===3?143:99)
 if(glasses)accessory(ctx,2,glasses,x,y,116)
 return target
}
let tab=0
const rooms=['Paris','Côte d’Azur','Berlin','Milan']
function category(n){tab=n;render()}
function wardrobe(){
 const [face,b,bc,bp,t,tc,tp]=state.look
 const j=state.job
 const level=j<0?Math.min(11,state.best.filter(s=>s>=2).length):j
 const room=Math.floor(level/3)
 scene.style.backgroundImage='url(room'+room+'.webp)'
 locationName.textContent=rooms[room]+' / '+(j<0?'Libre':'Niv. '+(j+1))
 const idx=tab===1?4:1
 const parts=[styles,tops,bottoms]
 for(const [i,button] of [...categories.children].entries())button.setAttribute('aria-pressed',i===tab)
 clothes.hidden=tab===3;pieces.hidden=tab!==3
 if(tab===3){
  pieces.replaceChildren()
  accessories.forEach(([label,...items],row)=>{
   const line=document.createElement('div')
   const title=document.createElement('h2')
   title.textContent=label
   choices(line,['Retirer',...items],7+row,(button,n,name)=>{
    if(!n){button.textContent='∅';return}
    const c=canvas();c.width=128;c.height=100
    accessory(c.getContext('2d'),row,n,64,row===3?8:50,row===2?125:94)
    button.append(c)
   })
   line.prepend(title);pieces.append(line)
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
  if(!tab&&b!==t){button.classList.remove('on');button.setAttribute('aria-pressed',false)}
 })
 choices(colors,shades,idx+1,(el,i)=>el.style.background='#'+palette[i])
 choices(patterns,prints,idx+2,(el,i)=>el.append(fabric(i,true)))
}
