// Anchor the handle to the fitted cuff. The bag keeps its original proportions.
function carryBag(target,look,show){
 const ctx=target.getContext('2d')
 const shape=look[20],cut=sleeveCut[look[4]]
 const ease=bands[shape].find(row=>row.y<=510&&row.y+row.h>510).extra
 const x=[366,371,374][cut]+ease
 const y=561
 const base=canvas()
 base.width=512;base.height=1024
 base.getContext('2d').drawImage(target,0,0)
 const skin=skinTones[look[0]]
 function paint(angle){
  ctx.clearRect(0,0,512,1024)
  ctx.drawImage(base,0,0)
  ctx.save()
  ctx.translate(x-4,y)
  ctx.rotate(angle)
  ctx.shadowColor='#220e2459';ctx.shadowBlur=6;ctx.shadowOffsetY=4
  accessory(ctx,0,look[7],0,58,150)
  ctx.restore()
  handLayer(ctx,skin,x,y)
 }
 paint(0)
 if((target!==model&&!show)||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const token=target.motion=Symbol()
 const start=performance.now()
 let last=0
 function animate(now){
  if(target.motion!==token||!target.isConnected||(show&&!modal.open))return
  if(now-last>42&&(show||!modal.open)){
   paint(Math.sin((now-start)*(show?.006:.0023))*(show?.065:.018))
   last=now
  }
  requestAnimationFrame(animate)
 }
 requestAnimationFrame(animate)
}
