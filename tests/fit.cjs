const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM})
 try{
 const p=await b.newPage({viewport:{width:1366,height:850},reducedMotion:'reduce'})
 const errors=[]
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
 await p.goto(process.env.URL||'http://127.0.0.1:8000')
 await p.waitForSelector('body.ready',{timeout:10000})
 await p.screenshot({path:'previews/desktop.jpg',quality:92})
 await p.setViewportSize({width:375,height:812})
 await p.screenshot({path:'previews/phone.jpg',quality:92})
 await p.click('#shape');await p.click('.tile:last-child')
 await p.click('#browse');await p.click('.tile:nth-child(9)')
 await p.click('#categories button:nth-child(2)');await p.click('#browse');await p.click('.tile:nth-child(7)')
 await p.reload();await p.waitForSelector('body.ready')
 assert.deepEqual(await p.evaluate(()=>[state.look[20],state.look[1],state.look[4]]),[4,8,6])
 for(let row=0;row<6;row++){
 const data=await p.evaluate(row=>{
  const out=canvas();out.width=5*300;out.height=3*680
  const c=out.getContext('2d');c.fillStyle='#bad0c6';c.fillRect(0,0,out.width,out.height)
  for(let i=0;i<15;i++){
   const look=[i%9,i,4,0,(i+row*2)%9,1,0,...Array(13).fill(0),row]
   if(row===3){look[7]=3;look[16]=i%6;look[17]=i%2;look[19]=i%3}
   if(row===5){
    look[0]=[0,6,2][Math.floor(i/5)]
    look[1]=[8,3,11][Math.floor(i/5)]
    look[4]=[0,2,1][Math.floor(i/5)]
    look[20]=i%5;look[7]=3;look[17]=1;look[18]=2
   }
   c.drawImage(draw(look),26,0,460,1024,i%5*300,Math.floor(i/5)*680,300,668)
  }
  return out.toDataURL('image/jpeg',.93)
 },row)
 require('fs').writeFileSync('/tmp/fit'+row+'.jpg',Buffer.from(data.split(',')[1],'base64'))
 }
 assert.deepEqual(errors,[])
 }finally{await b.close()}
})()
