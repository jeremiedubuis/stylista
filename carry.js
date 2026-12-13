// Palm centres measured on each 512px outfit sheet: screen left, right, grip height.
const palms=[
 [[115,400,573],[114,392,571],[114,390,575]],
 [[144,381,558],[141,370,558],[136,368,558]],
 [[99,414,558],[102,408,559],[109,402,559]],
 [[98,386,567],[104,385,567],[114,396,571]],
 [[113,398,573],[104,386,573],[98,374,575]],
 [[99,392,573],[104,388,573],[111,390,575]],
 [[106,388,570],[109,392,570],[115,396,571]],
 [[100,380,566],[109,390,566],[128,405,570]],
 [[113,398,574],[112,395,573],[114,391,575]]
]
const carries=['Main','Épaule','Croisé','Pochette','Coude','Dos']
function carryControls(){
 const box=document.createElement('section')
 box.id='carry'
 for(const [slot,labels] of [[16,carries],[17,['← Gauche','Droite →']],[18,['Près','Normal','Écarté']]]){
  const group=document.createElement('section')
  choices(group,labels,slot,(button,i,label)=>button.textContent=label)
  box.append(group)
 }
 const mode=state.look[16]
 const labels=mode===0?['Poignée','Pincée','Poignet plié']:mode===3?['En main','Inclinée','Au creux']:['Naturelle','Détendue','Sur la hanche']
 const poses=document.createElement('section')
 poses.setAttribute('aria-label','Pose de la main')
 choices(poses,labels,19,(button,i,label)=>button.textContent=label)
 box.append(poses)
 pieces.append(box)
}
function carryBag(target,look,show,upper){
 const [face,b,,,top,,,bag]=look
 const [mode,side,fit,choice]=look.slice(16)
 const [left,right,grip]=palms[face][b]
 const sign=side?1:-1
 const hand=side?right:left
 const mid=256+centers[face][top]*4
 const shoulder=mid+sign*86
 const edge=upper.getContext('2d').getImageData(0,346,512,1).data
 let outer=side?511:0
 while(outer!==256&&edge[4*outer+3]<160)outer-=sign
 const elbow=outer-sign*22
 const wrist=grip-60
 const base=canvas()
 base.width=512;base.height=1024
 base.getContext('2d').drawImage(target,0,0)
 const c=target.getContext('2d')
 const held=mode===0||mode===3
 const hip=!held&&choice===2
 const raised=(mode===1||mode===5)&&choice===0
 const bent=hip||raised
 const skin=handPalette(c,hand,grip)
 const sleeve=bent?sleeveLayer(upper,elbow,sign,top):null
 if(held||bent)uncover(base.getContext('2d'),hand,grip,sign,b,mid,bent)
 function bentArm(){
  const px=hip?mid+sign*50:shoulder+sign*(mode===5?-14:12)
  const py=hip?411:248
  const ex=elbow,ey=358
  const angle=Math.atan2(ex-px,py-ey)
  const length=Math.hypot(ex-px,py-ey)
  c.save();c.translate(ex,ey);c.rotate(angle)
  c.shadowColor='#21070988';c.shadowBlur=5
  c.drawImage(sleeve,-35,-24,70,length-13)
  c.restore()
  const pose=hip?'hip':'strap'

  handLayer(c,skin,px,py,sign,angle*sign,pose)
 }
 const trim=['','#aa1646','#925124','#27202a'][bag]
 function strap(x,y,cx,cy,endX,endY){
  c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(cx,cy,endX,endY)
  for(const [width,color] of [[13,'#271728aa'],[10,trim],[2,'#ffd899']]){
   c.lineWidth=width;c.strokeStyle=color;c.stroke()
  }
 }
 function paint(phase){
  c.clearRect(0,0,512,1024)
  c.drawImage(base,0,0)
  c.save()
  const swing=Math.sin(phase)*(show?.095:.026)
  const offset=(fit-1)*15
  c.shadowColor='#220e2470';c.shadowBlur=6;c.shadowOffsetY=3
  if(mode===5){
   c.globalCompositeOperation='destination-over'
   c.drawImage(extras,(bag-1)*400,0,400,400,mid-157,177,314,285)
   c.globalCompositeOperation='source-over'
   for(const s of [-1,1])strap(mid+s*82,198,mid+s*(44+offset),256,mid+s*104,347)
  }else{
   // In hand and clutch poses the wrist rotates about the elbow.

   const angle=held?sign*((mode===3?-.093:0)+offset/222+swing*.32):0
   const dx= Math.max(84-hand,Math.min(428-hand,Math.sin(angle)*(grip-350)))
   const x=held?hand+dx:mode===4?Math.max(76,Math.min(436,elbow+sign*(18+offset))):mid+sign*(105+offset)
   const y=held?grip:mode===4?366:422+offset
   const w=held?Math.min(174,2.18*Math.min(x,512-x)):149
   const arm=new Path2D()
   const point=(d,h)=>[hand+sign*d,h]
   arm.moveTo(...point(-42,344))
   arm.lineTo(...point(19,344));arm.lineTo(...point(38,wrist))
   arm.lineTo(...point(24,grip+15));arm.lineTo(...point(-16,grip+26))
   arm.lineTo(...point(-20,grip-29));arm.lineTo(...point(-13,wrist))
   arm.closePath()
   if(held){
    // Keep the outside contour intact as the elbow bends. Stretch only
    // the fabric between the torso and the inner edge of the arm.
    c.save();c.shadowColor='transparent'
    for(let h=350;h<grip+28;h++){
     const shift=Math.round(dx*Math.min(1,(h-350)/(grip-350)))
     if(!shift)continue
     const edge=hand-sign*Math.round(51-28*Math.min(1,(h-350)/(wrist-350)))
     const start=side?edge:0
     const width=side?512-edge:edge
     const seam=side?edge-65:edge
     c.clearRect(side?seam:0,h,width+65,1)
     c.drawImage(base,seam,h,65,1,seam+(side?0:shift),h,65+sign*shift,1)
     c.drawImage(base,start,h,width,1,start+shift,h,width,1)
    }
    c.restore()
   }
   const pose=mode===3?'clutch':['grip','pinch','wrist'][choice]
   const tilt=mode===3?[.1,.32,-.22][choice]:[0,.1,-.12][choice]
   const px=hand+dx*.79-sign*(Math.sin(tilt)*44+3)
   const py=y-5
   c.save();c.translate(held?px-sign*({grip:4,pinch:13,wrist:23,clutch:3}[pose]):x,held?py-(pose==='pinch'?4:0):y)
   c.rotate(mode===3?sign*tilt:swing)
   if(mode===0)accessory(c,0,bag,0,w*(.5-.14),w)
   else{
    const height=mode===3?85:98
    const start=mode===3?-21:mode===4?113:0
    if(mode===4){
     const pivot=elbow-x
     strap(-52,start+12,-68,12,pivot,-3)
     strap(pivot,-3,68,12,52,start+12)
    }
    c.drawImage(extras,(bag-1)*400,mode===3?178:169,400,221,-w/2,start,w,height)
   }
   c.restore()
   if(mode===1||mode===2){
    const origin=mode===1?shoulder:mid-sign*80
    strap(origin,196,mode===1?elbow:mid,302,x-sign*49-swing*9,y+16-sign*49*swing)
    if(mode===1)strap(origin,196,elbow+sign*22,265,x+sign*49,y+16+sign*49*swing)
   }
   c.shadowColor='transparent'
   if(held)handLayer(c,skin,px,py,sign,tilt,pose)
   else if(!bent){c.clip(arm);c.drawImage(base,0,0)}
  }
  if(bent)bentArm()
  c.restore()
 }
 paint(0)
 const token=target.motion=Symbol()
 if(mode===5||(target!==model&&!show)||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const start=performance.now()
 let last=0
 function animate(now){
  if(target.motion!==token||!target.isConnected||(show&&!modal.open))return
  if(now-last>42&&(show||!modal.open)){
   paint((now-start)*(show?.006:.0023));last=now
  }
  requestAnimationFrame(animate)
 }
 requestAnimationFrame(animate)
}
