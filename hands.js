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
 return colors[Math.floor(colors.length*.52)]||[184,106,65]
}
const handArt=Object.assign(new Image(),{src:'hands.webp?v=8'})
// Wrist centres on the 3 × 2 sprite sheet. Each tile has a 256px pitch.
const handTiles={grip:[0,147],pinch:[1,131],wrist:[2,163],clutch:[3,146],hip:[4,137],strap:[5,124]}
const paintedHands=new Map()
function handLayer(c,skin,x,y,sign,angle,pose){
 const [tile,axis]=handTiles[pose]
 const key=tile+'-'+skin
 if(!paintedHands.has(key)){
  const layer=canvas();layer.width=layer.height=128
  const ctx=layer.getContext('2d')
  ctx.drawImage(handArt,tile%3*256,Math.floor(tile/3)*256,256,256,0,0,128,128)
  const data=ctx.getImageData(0,0,128,128)
  const d=data.data
  for(let i=0;i<d.length;i+=4){
   const h=i>>9
   d[i+3]=Math.max(0,d[i+3]-4)*Math.min(1,Math.max(0,(h-3)/8))
   for(let j=0;j<3;j++)d[i+j]=skin[j]+(d[i+j]-[250,200,158][j])*.98
  }
  ctx.putImageData(data,0,0)
  paintedHands.set(key,layer)
 }
 c.save();c.translate(x,y);c.scale(sign,1);c.rotate(angle)
 c.shadowColor='#29091499';c.shadowBlur=3;c.shadowOffsetY=2
 c.drawImage(paintedHands.get(key),-axis*.34,-55,87,87)
 c.restore()
}

// Rebuild only the narrow region behind the arm. Follow the actual garment
// outline below the fingertips and taper towards the waist.
function uncover(ctx,hand,grip,sign,b,mid,bent){
 const bottom=grip+46
 const start=bent?365:grip-57
 const data=ctx.getImageData(0,start,512,bottom-start+1)
 const d=data.data
 const index=(x,y)=>4*((y-start)*512+x)
 let hem=mid+sign*210
 while(sign*(hem-mid)>60&&d[index(hem,bottom)+3]<160)hem-=sign
 for(let y=start;y<bottom;y++){
  const t=(bottom-y)/(bottom-365)
  const edge=Math.round(hem+((mid+sign*(b===2?66:48))-hem)*t*(b===2?Math.pow(t,3):.82+.18*t))
  const depth=Math.min(1,(y-365)/(grip-413))
  const reach=bent?Math.round((mid+sign*61)*(1-depth)+(hand-sign*27)*depth):hand-sign*26
  for(let x=reach;x>=0&&x<512;x+=sign){
   const dest=index(x,y)
   const mix=Math.min(1,(bottom-y)/9,bent?1:(y-start)/11)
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
function sleeveLayer(upper,elbow,sign,top){
 const layer=canvas();layer.width=70;layer.height=154
 const ctx=layer.getContext('2d')
 for(let i=0;i<154;i++){
  const t=i/153
  const y=Math.round(top===0?380+t*100:350+t*148)
  const center=elbow+sign*(top===0?7+14*t:18*t)
  const radius=top===0?22-10*t:top===1?22+7*Math.sin(t*4):23-5*t
  const round=top===0?52:35
  const cap=i<round?Math.sqrt(1-((round-i)/round)**2):1
  const sample=top===0?13-6*t:15-4*t
  if(top===0)ctx.globalAlpha=Math.min(1,i/36)
  if(cap)ctx.drawImage(upper,center-sample*cap,y,2*sample*cap,1,35-radius*cap,i,2*radius*cap,1)
 }
 return layer
}
