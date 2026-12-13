const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM})
 try{
  const p=await browser.newPage({viewport:{width:1366,height:850}})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.setDefaultTimeout(15000)
  await p.goto(process.env.URL||'http://127.0.0.1:8000')
  const ready=()=>p.waitForSelector('body.ready')
  await ready()
  // Simulate the original four-slot save on disk.
  await p.evaluate(()=>new Promise((resolve,reject)=>{
   const tx=db.transaction('atelier','readwrite')
   tx.objectStore('atelier').put({job:0,best:[1],look:[0,0,0,0],saved:[[1,1,1,1]]},'partie')
   tx.oncomplete=()=>resolve();tx.onerror=reject
  }))
  await p.reload();await ready()
  assert.equal(await p.evaluate(()=>state.saved[0].length),21)
  const click=s=>p.click(s)
  await click('.person');await click('.tile:last-child')
  await click('#undo');await click('#redo')
  await click('#categories button:nth-child(2)');await click('.wheel>button:last-child')
  await click('#categories button:nth-child(4)')
  for(let i=1;i<=4;i++)await click('#pieces div:nth-of-type('+i+') button:nth-child(2)')
  await click("#carry section:last-child button:nth-child(2)")
  assert.equal(await p.evaluate(()=>state.look[19]),1)
  for(let mode=1;mode<=6;mode++){
   await click('#carry section:first-child button:nth-child('+mode+')')
   assert.equal(await p.evaluate(()=>state.look[16]),mode-1)
  }
  await click('#carry section:first-child button:nth-child(3)')
  await click('#carry section:nth-child(2) button:first-child')
  await click('#carry section:nth-child(3) button:last-child')
  await click('#undo');await click('#redo')
  await click('#categories button:nth-child(3)')
  // Verify a range of winning looks without assuming the player owns accessories.
  const variety=await p.evaluate(()=>jobs.map((_,j)=>{
   const cuts=new Set(),shirts=new Set()
   let miss=false
   for(let b=0;b<bottoms.length;b++)for(let t=0;t<tops.length;t++)
    for(let color=0;color<8;color++)for(let pattern=0;pattern<6;pattern++){
     const look=expand([0,b,color,pattern,t,color,pattern,0,0,0,0])
     const score=inspiration(j,look).length
     if(score>=3){cuts.add(b);shirts.add(t)}
     if(score<2)miss=true
    }
   return [cuts.size,shirts.size,miss]
  }))
  for(const [cuts,shirts,miss] of variety)assert.ok(cuts>=8&&shirts>=5&&miss)
  const solutions=[[0,0,3],[1,4,5],[7,1,5],[0,6,1],[3,7,2],[1,3,3],[8,4,2],[10,2,3],[1,7,5],[9,6,1],[7,0,1],[2,1,0]]
  for(const [i,[cut,color,print]] of solutions.entries()){
   if(i===1){
    await p.reload();await ready()
    assert.deepEqual(await p.evaluate(()=>state.look.slice(4,11)),[1,0,0,1,1,1,1])
    await p.setViewportSize({width:375,height:812})
   }
   assert.match(await p.locator('#scene').getAttribute('style'),new RegExp('room'+Math.floor(i/3)))
   await click('#browse')
   await p.locator('dialog .tile').nth(cut).click()
   await p.locator('#colors button').nth(color).click()
   await p.locator('#patterns button').nth(print).click()
   await click('#go')
   assert.equal(await p.locator('#stars').innerText(),String((i+1)*3))
   await click('dialog .primary')
  }
  for(const [i,rows] of [[5,6],[3,7],[1,4]].entries()){
   await click('#categories button:nth-child(3)')
   await click('#browse')
   await p.locator('dialog .tile').nth([11,5,12][i]).click()
   await p.locator('#colors button').nth([4,7,6][i]).click()
   await p.locator('#patterns button').nth([3,4,0][i]).click()
   await click('#categories button:nth-child(4)')
   for(const row of rows)await click('#pieces div:nth-of-type('+row+') button:nth-child(3)')
   await click('#categories button:last-child')
   await click('#pieces div:first-of-type button:nth-child('+[2,4,3][i]+')')
   await click('#shoeColors button:nth-child(5)')
   if(!i){
    await p.reload();await ready()
    assert.deepEqual(await p.evaluate(()=>state.look.slice(16,19)),[2,0,2])
    assert.equal(await p.evaluate(()=>state.look[19]),1)
    assert.deepEqual(await p.evaluate(()=>state.look.slice(11,16)),[2,2,0,1,4])
   }
   await click('#go')
   assert.equal(await p.locator('#stars').innerText(),String(39+i*3))
   await click('dialog .primary')
  }
  await click('dialog .primary')
  await click('.exit')
  await click('nav button:first-child');await click('dialog .primary');await click('#go')
  assert.equal(await p.locator('dialog h1').innerText(),'Dans ton album')
  assert.deepEqual(errors,[])
  console.log('Passed migration, layered outfits, all 15 levels, runway and free mode')
 }finally{await browser.close()}
})()
