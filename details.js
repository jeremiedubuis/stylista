const footwear=['Classiques','Ballerines','Mocassins','Baskets']
function ornament(c,row,n,x,y,size){
 c.save();c.translate(x,y);c.scale(size,size)
 const sx=(n-1)*418
 if(row===4){
  const w=[0,24,34,32][n]
  for(const side of [-1,1])c.drawImage(jewels,sx,367,418,290,side*46-w/2,-6,w,w*.8)
 }else if(row===5)c.drawImage(jewels,sx,670,418,286,-26,-18,52,36)
 else c.drawImage(jewels,sx,1040,418,130,-65,-12,130,24)
 c.restore()
}
const shoeSamples=new Map()
function shoes(c,f,b,style,color){
 if(!style)return
 const key=style*8+color
 if(!shoeSamples.has(key)){
  const s=canvas();s.width=96;s.height=108
  const ctx=s.getContext('2d')
  const sy=[0,555,390,268][style]
  ctx.drawImage(shoeArt,[0,13,531,1066][style],sy,450,940-sy,0,0,96,108)
  const data=ctx.getImageData(0,0,96,108),d=data.data
  const rgb=palette[color].match(/../g).map(v=>parseInt(v,16))
  for(let i=0;i<d.length;i+=4){
   if(d[i+2]>d[i]+12){
    const light=d[i+1]/98
    for(let k=0;k<3;k++)d[i+k]=rgb[k]*light
   }
  }
  ctx.putImageData(data,0,0)
  shoeSamples.set(key,s)
 }
 const height=[0,39,48,57][style]
 for(const x of [234,276])c.drawImage(shoeSamples.get(key),x-22,1018-height,44,height)
}
function shoeRack(face,b){
 const [style,color]=state.look.slice(14)
 const grid=document.createElement('div'),swatches=document.createElement('div')
 const title=document.createElement('h2')
 title.textContent=footwear[style]+(style?' · '+shades[color]:'')
 choices(grid,footwear,14,(button,i,label)=>{
  const preview=garment([face,b<2?b:0,state.look[2],state.look[3]])
  shoes(preview.getContext('2d'),face,b,i,color)
  const crop=canvas();crop.width=200;crop.height=110
  crop.getContext('2d').drawImage(preview,-156,-914)
  button.append(crop,label)
 })
 swatches.id='shoeColors'
 choices(swatches,shades,15,(button,i)=>{
  if(!style){button.classList.remove("on");button.setAttribute("aria-pressed",false)}
  button.style.background='#'+palette[i]
  button.onclick=()=>change([...state.look.slice(0,14),style||1,i,...state.look.slice(16)])
 })
 pieces.replaceChildren(title,grid,swatches)
}
