const {chromium}=require('playwright')
;(async()=>{
let browser=await chromium.launch({executablePath:process.env.CHROMIUM})
try{
const p=await browser.newPage({viewport:{width:1366,height:850}})
p.on('pageerror',console.error)
p.on('console',m=>console.log(m.text()))
await p.goto('http://127.0.0.1:8000')
await p.waitForSelector('#cuts button',{timeout:5000})
await p.click('#patterns button:nth-child(4)')
await p.click('#go')
await p.click('dialog .primary')
await p.waitForTimeout(300)
await p.reload()
await p.waitForSelector('#cuts button')
console.log(await p.locator('#brief').innerText(),await p.locator('#stars').innerText())
if(!(await p.locator("#brief").innerText()).includes("02"))throw Error("reload")
await p.setViewportSize({width:375,height:812})
await p.click('.person');await p.click('.tile:last-child')
await p.click('#undo');await p.click('#redo')
await p.click('nav button:last-child');await p.click('dialog .primary');await p.click('dialog .primary')
console.log(await p.locator('dialog').innerText())
await p.click(".exit")
for(let i=1;i<12;i++){
 const answer=[[1,4,5],[2,1,2],[0,6,1],[2,7,4],[1,3,3],[0,4,2],[0,2,0],[1,7,5],[0,6,4],[2,0,1],[1,1,0]][i-1]
 for(const [j,id] of ["cuts","colors","patterns"].entries())await p.locator("#"+id+" button").nth(answer[j]).click({timeout:4000})
 await p.click("#go");console.log(i+1,await p.locator("#stars").innerText());await p.click("dialog .primary")
}
await p.waitForTimeout(300)
await p.reload();await p.waitForSelector("#cuts button");if(await p.locator("#stars").innerText()!=="36")throw Error("score")
await p.click("nav button:nth-child(2)");await p.click("dialog .primary");await p.click("#go");console.log(await p.locator("dialog h1").innerText())
}finally{await browser.close()}
})()
