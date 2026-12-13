const {chromium}=require('playwright')
const fs=require('node:fs')
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM})
 try{
  const page=await browser.newPage({reducedMotion:'reduce'})
  page.on('pageerror',console.error)
  await page.goto(process.env.URL||'http://127.0.0.1:8000')
  await page.waitForSelector('body.ready')
  const dir=process.env.CAPTURES||'/tmp/poses'
  fs.mkdirSync(dir,{recursive:true})
  for(let bag=1;bag<=3;bag++){
   for(let mode=0;mode<6;mode++){
    const data=await page.evaluate(([bag,mode])=>{
     const sheet=canvas();sheet.width=6*336;sheet.height=3*600
     const ctx=sheet.getContext('2d')
     ctx.fillStyle='#283638';ctx.fillRect(0,0,sheet.width,sheet.height)
     for(let choice=0;choice<3;choice++)for(let side=0;side<2;side++)for(let fit=0;fit<3;fit++){
      const face=(3*choice+fit+side+mode+bag)%9
      const b=(fit+bag+choice)%3,t=(choice+bag+mode)%3
      const look=[face,b,0,0,t,7,0,bag,0,0,0,0,0,0,0,0,mode,side,fit,choice]
      const modelCanvas=draw(look)
      const x=336*(side*3+fit),y=choice*600
      ctx.drawImage(modelCanvas,side*176,158,336,560,x,y,336,560)
      ctx.fillStyle='white';ctx.font='16px sans-serif'
      ctx.fillText([names[face],carries[mode],side?'D':'G',fit+1,choice+1].join(' · '),x+12,y+585)
     }
     return sheet.toDataURL('image/jpeg',.95)
    },[bag,mode])
    fs.writeFileSync(dir+'/'+bag+'-'+mode+'.jpg',Buffer.from(data.split(',')[1],'base64'))
   }
  }
 }finally{await browser.close()}
})()
