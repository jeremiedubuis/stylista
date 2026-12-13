const handArt=Object.assign(new Image(),{src:'hands.webp?v=8'})
const paintedHands=new Map()
function handLayer(c,skin,x,y){
 const key=skin.join(',')
 if(!paintedHands.has(key)){
  const layer=canvas();layer.width=layer.height=128
  const ctx=layer.getContext('2d')
  ctx.drawImage(handArt,0,0,256,256,0,0,128,128)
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
 c.save();c.translate(x,y)
 c.shadowColor='#29091499';c.shadowBlur=3;c.shadowOffsetY=2
 c.drawImage(paintedHands.get(key),-50,-56,87,87)
 c.restore()
}

// The two original skirts include a relaxed hand. Continue the fabric
// behind the new grip using the adjacent folds and the skirt's outer edge.
function uncover(ctx){
 const start=506,bottom=610
 const data=ctx.getImageData(0,start,512,bottom-start+1)
 const d=data.data
 const index=(x,y)=>4*((y-start)*512+x)
 let hem=466
 while(hem>312&&d[index(hem,bottom)+3]<160)hem--
 for(let y=start;y<bottom;y++){
  const t=(bottom-y)/(bottom-365)
  const edge=Math.round(hem+(304-hem)*t*(.82+.18*t))
  for(let x=343;x<405;x++){
   const dest=index(x,y)
   const mix=Math.min(1,(bottom-y)/9,(y-start)/8)
   if(x>edge){d[dest+3]*=1-mix;continue}
   let src=index(342-(x-343)%22,y)
   while(d[src+3]<160&&src>index(312,y))src-=4
   for(let k=0;k<3;k++)d[dest+k]=d[dest+k]*(1-mix)+mix*d[src+k]*(1-.25*Math.exp((x-edge)/5))
   d[dest+3]=d[dest+3]*(1-mix)+mix*d[src+3]
  }
 }
 ctx.putImageData(data,0,start)
}
