// Toe centers and sole baseline in each 512 × 1024 illustration.
const feet=[
 [[221,279,1012],[218,276,1014],[196,293,1014]],
 [[233,285,1014],[231,282,1016],[216,285,1015]],
 [[222,281,1014],[231,288,1016],[219,307,1014]],
 [[206,261,1016],[213,278,1017],[214,304,1016]],
 [[222,280,1013],[216,276,1015],[185,279,1014]],
 [[215,274,1016],[217,278,1017],[198,295,1016]],
 [[207,281,1014],[217,278,1015],[203,307,1015]],
 [[205,265,1017],[219,279,1017],[213,314,1017]],
 [[223,278,1012],[218,276,1015],[201,294,1013]]
]
const footwear=['Classiques','Ballerines','Mocassins','Baskets']
function jewel(c,x,y,r,color){
 c.fillStyle=color;c.strokeStyle='#e7bb67';c.lineWidth=1.6
 c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();c.stroke()
 c.fillStyle='#fffc';c.beginPath();c.arc(x-r*.32,y-r*.38,r*.24,0,7);c.fill()
}
function ornament(c,row,n,x,y,size){
 c.save();c.translate(x,y);c.scale(size,size)
 const tone=['','#fff7db','#16ad99','#cb305e'][n]
 c.strokeStyle='#f6cc78';c.lineWidth=3
 if(row===4){
  for(const side of [-1,1]){
   c.save();c.scale(side,1);c.translate(49,0)
   c.shadowColor='#432232';c.shadowBlur=3
   jewel(c,0,0,5,'#fff6dc')
   if(n===2){c.beginPath();c.ellipse(0,14,9,13,0,0,7);c.stroke()}
   if(n===3){c.fillRect(-1,5,2,15);jewel(c,0,21,7,tone)}
   c.restore()
  }
 }else{
  if(row===6){
   c.fillStyle=['','#382439','#a85331','#e5bd75'][n]
   c.fillRect(-65,-8,130,16);c.strokeRect(-14,-9,28,18)
  }else{
   for(let i=0;i<6;i++){
    c.rotate(Math.PI/3)
    if(n===1)jewel(c,0,10,6,tone)
    else {c.fillStyle=tone;c.fill(new Path2D('M-6 4L0 21L6 4Z'))}
   }
   jewel(c,0,0,6,'#ffe7a3')
  }
 }
 c.restore()
}
function shoes(c,f,b,style,color){
 if(!style)return
 const [left,right,y]=feet[f][b]
 for(const x of [left,right]){
  c.save();c.translate(x,y)
  if(b===1)c.scale(.92,.56)
  const leather=c.createLinearGradient(-25,0,25,0)
  ;['#30192b','#'+palette[color],'#'+palette[color],'#392339'].forEach((v,i)=>leather.addColorStop([0,.27,.68,1][i],v))
  function shape(path,fill){c.fillStyle=fill;c.fill(new Path2D(path))}
  shape('M-25 -22 Q-28 2 0 2 Q28 2 25 -22Z',style===3?'#fff5df':'#261924')
  shape('M-25 -22 Q-25 -38 0 -33 Q25 -38 25 -22 Q26 -3 0 -3 Q-26 -3 -25 -22',leather)
  shape('M-20 -17 Q-15 -8 12 -10 Q-15 -4 -20 -17','#fff5')
  if(style===1){
   shape('M0 -27 Q-26 -48 -19 -22 Q-16 -16 0 -27 Q24 -14 19 -36 Q15 -41 0 -27',leather)
   jewel(c,0,-27,4,'#fff5da')
  }else if(style===2){
   c.fillStyle='#382637';c.fillRect(-24,-29,48,9)
   c.strokeStyle='#f8cb70';c.lineWidth=3;c.strokeRect(-8,-30,16,10)
  }else{
   c.strokeStyle='#fff9ed';c.lineWidth=3
   c.stroke(new Path2D('M-11 -30L11 -22M11 -30L-11 -22M-12 -17H12'))
  }
  c.restore()
 }
}
function shoeRack(face,b){
 const [style,color]=state.look.slice(14)
 const grid=document.createElement('div'),swatches=document.createElement('div')
 const title=document.createElement('h2')
 title.textContent=footwear[style]+(style?' · '+shades[color]:'')
 choices(grid,footwear,14,(button,i,label)=>{
  const preview=garment([face,b,state.look[2],state.look[3]])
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
