const {chromium}=require('playwright')
const fs=require('node:fs')
const assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM})
 try{
  const page=await browser.newPage({reducedMotion:'reduce'})
  await page.goto(process.env.URL||'http://127.0.0.1:8000')
  await page.waitForSelector('body.ready')
  const dir=process.env.CAPTURES||'/tmp/poses'
  fs.mkdirSync(dir,{recursive:true})
  const result=await page.evaluate(()=>{
   const sheet=canvas();sheet.width=5*254;sheet.height=3*350
   const c=sheet.getContext('2d')
   c.fillStyle='#d5dfd1';c.fillRect(0,0,sheet.width,sheet.height)
   for(let bag=1;bag<=3;bag++)for(let shape=0;shape<5;shape++){
    const look=[(bag*3+shape)%9,(bag-1)*5+shape,4,0,(shape+bag)%3,1,0,bag,0,0,0,0,0,0,0,0,5,0,2,2,shape]
    const normal=expand(look)
    if(normal[20]!==shape||normal[7]!==bag||draw(look).toDataURL()!==draw(normal).toDataURL())return null
    c.drawImage(draw(look),258,390,254,350,shape*254,(bag-1)*350,254,350)
   }
   return sheet.toDataURL()
  })
  assert.ok(result)
  fs.writeFileSync(dir+'/bags.png',Buffer.from(result.split(',')[1],'base64'))
 }finally{await browser.close()}
})()
