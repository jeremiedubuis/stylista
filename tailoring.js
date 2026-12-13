// Measurements in the 512 × 1024 dressing canvas. Shared waist, independent hems.
const bottoms=['Jupe midi','Jupe longue','Pantalon large','Jean droit','Fuseau','Pantalon cargo','Pantacourt','Pantalon évasé','Short à revers','Bermuda','Short marin','Jupe plissée','Jupe crayon','Jupe portefeuille','Jupe-culotte']
const tops=['Manches ballon','Col montant','Blazer','Marinière','Cardigan','Boléro','Blouse lavallière','Pull torsadé','Gilet de costume']
const sets=[0,1,2,4,7,5,3,2,6,3,0,4,8,6,1]
const styles=['Robe midi','Robe longue','Tailleur','Denim','Après-ski','Exploratrice','Riviera','Disco','Vacances','Promenade','Matelot','Campus','Bureau','Terrasse','Vernissage']
const sleeveCut=[0,1,2,0,1,2,0,1,2]
function fabricPath(c,color,print){
 const ink='#341e2bcc',cloth='#'+palette[color]
 return function(path,fill=cloth,width=1.6){
  const shape=new Path2D(path)
  if(fill){
   c.fillStyle=fill;c.fill(shape)
   if(fill===cloth&&print){
    c.save();c.globalAlpha=.5;c.fillStyle=c.createPattern(fabrics[print],'repeat');c.fill(shape);c.restore()
   }
  }
  if(width){c.strokeStyle=ink;c.lineWidth=width;c.stroke(shape)}
 }
}
function lowerPiece(c,face,b,color,print,sample=false){
 const paint=fabricPath(c,color,print),shade='#32133240',shine='#fff9dc59'
 // hem height, width at hem, inseam start
 const [hem,width,rise]=[
  null,null,[951,105,518],[955,66,505],[962,46,514],[898,81,538],
  [793,72,509],[966,104,510],[594,96,509],[697,92,510],[568,100,510],
  [609,122,0],[741,72,0],[786,132,0],[738,117,512]
 ][b]
 c.save();c.translate(256,0)
 for(const side of [-1,1]){
  c.save();c.scale(side,1)
  if(!sample&&hem<950){
   paint('M1 494 Q-2 604 6 690 C8 719 3 762 6 817 L8 956 L35 956 Q31 923 48 851 C75 753 54 745 61 681 Q89 544 78 494Z','rgb('+skinTones[face]+')',1.2)
   paint('M6 698 Q4 786 9 938 L13 938 Q10 768 18 731Z',shade,0)
  }
  c.restore()
 }
 // Draw one continuous outline so the fly doesn't split the waistband.
 const knee=b===7?'C86 577 53 671 64 745 Q75 865 104 966':b===4?'Q80 599 58 700 Q60 801 46 962':
  'Q'+(b===11?94:90)+' '+Math.min(hem-40,558)+' '+width+' '+hem
 const half='M0 364 H48 Q83 411 87 486 '+knee+' Q'+(width/2)+' '+(hem+9)+' '+(rise?4:-1)+' '+hem+(rise?' L1 '+rise:'')+' L0 '+(rise||hem)
 for(const side of [-1,1]){
  c.save();c.scale(side,1)
  paint(half+' L-1 365Z',undefined,0)
  paint(half,null)
  c.save();c.clip(new Path2D(half+'Z'))
  paint('M46 371 Q75 425 74 494 L'+(width-16)+' '+hem+' H145 V368Z',shade,0)
  if(rise){
   paint('M1 '+rise+' Q13 '+(rise+14)+' 9 '+(rise+48)+' L6 '+hem+' H0Z',shade,0)
   paint('M0 '+rise+' l30 -14 -21 16 24 11 -24 -6Z','#37142a22',0)
   paint('M21 386 L38 486 L28 429Z',shade,0)
   paint('M55 386 Q49 430 84 431',null,2)
   if([2,3,6,7,14].includes(b))paint('M37 446 L'+(width*.48+4)+' '+(hem-9)+' L'+(width*.48-3)+' '+(hem-9)+'Z',shine,0)
   if([5,6,8,9].includes(b)){
    paint('M0 '+(hem-30)+' h115 v34 H0Z')
    paint('M0 '+(hem-29)+' h115 v6 H0Z',shine,0)
   }
   if(b===5){
    paint('M45 530 H89 L87 637 L67 645 L45 633Z')
    paint('M43 530 H91 V553 L67 562 L43 553Z',shade)
   }
   if(b===10)for(let y=395;y<495;y+=40)paint('M36 '+y+'a6 6 0 1 0 12 0a6 6 0 1 0 -12 0','#ffe094')
  }else if(b===11){
   for(let j=1;j<=4;j++)paint('M'+(j*11)+' 385 L'+(j*26)+' 615 h-13Z',shade,1)
  }else paint('M26 390 L48 '+(hem+2)+' H32Z',shade,0)
  c.restore();c.restore()
 }
 if(b===13){
  paint('M-42 380 Q6 389 91 510 Q82 667 -28 789 L-62 786 Q64 670 84 515Z',shade,1)
  paint('M-39 376 L24 426 L6 437Z',shine,0)
 }
 waistband(c,color,print)
 if(rise)paint('M0 379 V458 Q12 458 12 436 V379',null,1.4)
 c.restore()
}
function waistband(c,color,print){
 const paint=fabricPath(c,color,print)
 paint('M-47 350 H47 L54 378 H-54Z')
 paint('M-52 372 H52 V377 H-52Z','#32133240',0)
 paint('M-5 364a5 5 0 1 0 10 0a5 5 0 1 0 -10 0','#ffdc86')
}
function styleTop(c,t,color,print){
 if(t<3)return
 c.save();c.translate(256,0)
 const paint=fabricPath(c,color,print),cream='#fff0ce',dark='#30213299'
 c.clip(new Path2D('M-69 202 Q0 172 69 202 L47 350 H-47Z'))
 if(t===3||t===7){
  paint('M-73 180 H73 V354 H-73Z')
  if(t===3){
   for(let y=228;y<350;y+=21)paint('M-76 '+y+'q76 12 152 0v9q-76 12 -152 0Z',cream,0)
   paint('M-50 183 Q0 252 50 183 L47 174Z',cream)
  }else{
   for(let x=-42;x<=42;x+=21)for(let y=200;y<350;y+=19)paint('M'+x+' '+y+' l9 12 -9 12 -9 -12Z','#ffffff30',1)
  }
 }else if(t===4||t===8){
  paint('M-75 180 L0 289 L75 180 V370 H-75Z')
  paint('M-60 191 L0 287 L60 191 L0 311Z',t===4?cream:dark)
  paint('M0 292 V350',null)
  for(let y=305;y<350;y+=18)paint('M1 '+y+'a4 4 0 1 0 8 0a4 4 0 1 0 -8 0','#f9d483')
 }else if(t===5){
  paint('M-45 178 Q0 296 45 178 L36 352 H-36Z',cream)
  paint('M-70 274 Q0 336 70 274 V356 H-70Z')
  paint('M-69 278 Q0 343 69 278',null,4)
 }else{
  paint('M-9 223 L-31 320 L-9 308 L0 237 L20 324 L31 305 L7 219Z',cream)
  paint('M0 218 Q-68 166 -48 238 Q-45 250 0 224 Q63 266 47 199 Q43 183 0 218Z',cream)
  paint('M-9 210 H9 V231 H-9Z','#d4a556')
 }
 c.restore()
}

// Horizontal easing between anatomical landmarks keeps eyes and soles fixed.
const figures=['Équilibrée','Sportive','Sablier','Hanches rondes','Épanouie']
const widths=[
 [1,1.03,1.06,1.1,1.08,1.06,1.04,1.02,1],
 [1,1.14,1.17,1.21,1.13,1.12,1.1,1.06,1],
 [1,1.07,1.23,1.12,1.29,1.25,1.13,1.06,1],
 [1,1.04,1.09,1.22,1.34,1.31,1.17,1.08,1],
 [1,1.15,1.31,1.44,1.41,1.35,1.21,1.11,1]
]
const fitBuffer=Object.assign(document.createElement("canvas"),{width:512,height:1024})
// Group adjacent rows with equal ease to keep runway redraws inexpensive.
const bands=widths.map(profile=>{
 const points=[156,202,280,360,485,580,711,850,973]
 const rows=[]
 for(let i=1;i<points.length;i++){
  const a=points[i-1],b=points[i]
  for(let y=a;y<b;y++){
   const k=(y-a)/(b-a)
   const scale=profile[i-1]+(profile[i]-profile[i-1])*k*k*(3-2*k)
   const extra=Math.round(99*(scale-1))
   if(rows.at(-1)?.extra===extra)rows.at(-1).h++
   else rows.push({y,h:1,extra})
  }
 }
 return rows
})
function fitFigure(target,shape){
 if(shape===undefined)return
 const c=target.getContext('2d')
 const buffer=fitBuffer.getContext('2d')
 buffer.clearRect(0,0,512,1024);buffer.drawImage(target,0,0)
 c.clearRect(0,156,512,817)
 for(const {y,h,extra} of bands[shape]){
  c.drawImage(fitBuffer,157,y,198,h,157-extra,y,198+extra*2,h)
  // Carry wrists outward with the hips, keeping wide bags inside the canvas.
  const pad=Math.max(0,extra-26)
  c.drawImage(fitBuffer,0,y,157,h,pad-extra,y,157-pad,h)
  c.drawImage(fitBuffer,355,y,157,h,355+extra,y,157-pad,h)
 }
}
function silhouettes(){
 popup('<h1>Silhouettes</h1><p>Choisis ta silhouette pour cette création.</p><div class="grid"></div>')
 choices(modal.querySelector('.grid'),figures,20,(button,i,label)=>{
  const look=state.look.slice();look[20]=i
  button.classList.add('tile');button.append(draw(look),label)
  button.addEventListener('click',()=>modal.close())
 })
}
