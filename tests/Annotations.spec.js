const {test, expect}=require('@playwright/test')

//Only
/*test.only('Part-One', async({page})=>{
    console.log('This is Part-One')
})
*/
//Skip
/*test.skip(' Part-Two', async({page})=>{
    console.log('This is Part-Two')
})

test(' Part-Three', async({page, browserName})=>{
    console.log('This is Part-Three')
    if(browserName==='chromium')
    {
        test.skip()
    }
})
*/

//Fixme
/*test('Part-Four', async({page})=>{
    test.fixme()
    console.log('This is Part-Four')

})
*/

// Fail

/*test(' Part-Five', async({page})=>{
    test.fail()  //exp
    console.log('This is Part-Five')
    expect(1).toBe(2);  //If both exp & Actual is failed then test pass
})

test(' Part-Six', async({page, browserName})=>{
    console.log('This is Part-Six')
    if(browserName==='firefox')
    {
    test.fail()  //exp
    }
})
*/

//Slow()

test(' Part-Seven', async({page})=>{
    test.slow();
   // test.setTimeout(5000)
    await page.goto('https://www.demoblaze.com/index.html')
    console.log('This is Part-Seven')
})
