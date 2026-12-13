// Local coordinates put the handle at (0,0), with the wrist above it.
// Sample the illuminated and shaded sides of each painted hand before masking.
function handPalette(ctx,x,y){
 const pixels=ctx.getImageData(x-9,y-38,19,19).data
 const colors=[]
 for(let i=0;i<pixels.length;i+=4){
  const [r,g,b,a]=pixels.subarray(i,i+4)
  if(a>190&&r>g&&g>b)colors.push([r,g,b])
 }
 colors.sort((a,b)=>a[0]+a[1]-b[0]-b[1])
 const color=(p,k=1)=>'rgb('+ (colors[Math.floor(p*colors.length)]||[184,106,65]).map(v=>Math.round(v*k)).join(',')+')'
 return [color(.05,.56),color(.16),color(.55),color(.9,1.08)]
}

function handLayer(c,skin,x,y,sign,angle,pose,front){
 const [ink,shade,tone,light]=skin
 c.save()
 c.translate(x,y);c.scale(sign,1);c.rotate(angle)
 c.shadowColor='transparent'
 function paint(path,a,b){
  const fill=c.createLinearGradient(a,0,b,0)
  ;[shade,tone,light,tone,shade].forEach((v,i)=>fill.addColorStop([0,.27,.46,.74,1][i],v))
  const shape=new Path2D(path)
  c.fillStyle=fill;c.strokeStyle=ink;c.lineWidth=.85
  c.fill(shape);c.globalAlpha=.42;c.stroke(shape);c.globalAlpha=1
 }
 if(!front){
  // The wrist overlaps the painted cuff. Fade along its length so no
  // hard transverse outline separates the skin tones.
  const path=new Path2D('M-12 -52 Q-11 -35 -18 -21 C-23 -13 -21 -3 -17 2 Q-6 10 15 3 Q23 0 18 -17 Q11 -32 12 -52Z')
  const fill=c.createLinearGradient(-18,0,18,0)
  ;[shade,tone,light,tone,shade].forEach((v,i)=>fill.addColorStop(i*.25,v))
  c.fillStyle=fill
  c.save();c.clip(path)
  for(let h=-52;h<9;h++){
   c.globalAlpha=Math.min(1,(h+52)/11)
   c.fillRect(-24,h,48,1.3)
  }
  c.restore()
 }else{
  c.shadowColor='#2c0c0960';c.shadowBlur=1.5;c.shadowOffsetY=1
  for(let i=0;i<4;i++){
   const length=({grip:[9,11,10,6],pinch:[10,0,-4,-7],clutch:[25,29,25,17],
    wrist:[12,10,7,3],strap:[8,10,8,5],hip:[26,29,25,18]})[pose][i]
   const bend=pose==='clutch'||pose==='hip'?-9+i*3:pose==='pinch'?i*2:-2
   c.save();c.translate(-13+i*8.7,[-3,-4,-4,-5][i]);c.rotate([.065,.01,-.025,-.08][i])
   c.transform(1,0,bend/(length+20),1,0,0)
   paint('M-4 -10 Q-1 -16 4 -10 Q5 -6 4 -3 L3.7 '+length+' q-3.4 6 -7.5 0 Q-5 -6 -4 -10Z',-7,7)
   const joint=c.createLinearGradient(0,-16,0,-5)
   joint.addColorStop(0,tone);joint.addColorStop(1,'transparent')
   c.shadowColor='transparent';c.fillStyle=joint;c.fillRect(-4.4,-15,8.8,10)
   c.shadowColor='transparent'
   c.fillStyle='#ffdecb88';c.beginPath();c.ellipse(0,length-2,2.4,3,0,0,7);c.fill()
   c.fillStyle='#5e230d45';c.fillRect(-3,length-8,5,.9)
   c.restore()
  }
  if(pose!=='clutch')paint('M-16 -23 C-26 -21 -26 -4 -18 2 Q-13 6 -10 0 L-12 -9 Q-12 -17 -16 -23',-24,-10)
 }
 c.restore()
}

// Rebuild only the narrow region behind the arm. Follow the actual garment
// outline below the fingertips and taper towards the waist.
function uncover(ctx,hand,grip,sign,b,mid,bent){
 const bottom=grip+38
 const start=bent?365:grip-44
 const data=ctx.getImageData(0,start,512,bottom-start+1)
 const d=data.data
 const index=(x,y)=>4*((y-start)*512+x)
 let hem=mid+sign*210
 while(sign*(hem-mid)>60&&d[index(hem,bottom)+3]<160)hem-=sign
 for(let y=start;y<bottom;y++){
  const t=(bottom-y)/(bottom-365)
  const edge=Math.round(hem+((mid+sign*(b===2?84:73))-hem)*t*(b===2?Math.pow(t,3):.82+.18*t))
  const reach=hand-sign*Math.round(y<grip-48?54-28*(y-365)/(grip-48-365):26)
  for(let x=reach;x>=0&&x<512;x+=sign){
   const dest=index(x,y)
   const mix=Math.min(1,(bottom-y)/9)
   if(sign*(x-edge)>0){d[dest+3]*=1-mix;continue}
   let src=index(reach-sign*(1+Math.abs(x-reach)%22),y)
   while(d[src+3]<160&&Math.abs((src/4)%512-mid)>56)src-=4*sign
   for(let k=0;k<3;k++)d[dest+k]=d[dest+k]*(1-mix)+mix*d[src+k]*(1-.25*Math.exp(-Math.abs(x-edge)/5))
   d[dest+3]=d[dest+3]*(1-mix)+mix*d[src+3]
  }
 }
 ctx.putImageData(data,0,start)
}

// Map a painted sleeve from the elbow to a new wrist direction.
function sleeveLayer(base,hand,grip,sign,top){
 const layer=canvas();layer.width=70;layer.height=154
 const ctx=layer.getContext('2d')
 for(let i=0;i<154;i++){
  const t=i/153
  const y=Math.round(350+t*(grip-398))
  const center=hand-sign*(18*(1-t)+3)
  const radius=top===0?22-10*t:top===1?22+10*Math.sin(t*4):23-5*t
  const cap=i<21?Math.sqrt(1-((21-i)/21)**2):1
  if(cap)ctx.drawImage(base,center-radius*cap,y,2*radius*cap,1,35-radius*cap,i,2*radius*cap,1)
 }
 return layer
}
