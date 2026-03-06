import{ test, expect} from '@playwright/test';
///beforeAll-- it will run for before grouping-- 
//afterAll-- it will run for after grouping--
//beforeEach-- it will run for each test case-- example. login
///after each-- logout 

test.beforeAll(async()=>{
    console.log('this is beforeAll hook....')

})


test.afterAll(async()=>{
    console.log('this is afterAll hook...')
})
///group skip
test.describe.skip('Group 1',()=>{
    test('test 1',async({})=>{
        console.log('test 1');
    })
    test('test 2', async({})=>{
        console.log('test 2');
    })


    })
    ///run only that group 
    test.describe.only('group 2',()=>{
        test('test 3', async({})=>{
            console.log('test3');
 
        })
        ///if you run few test cases in grouping then you can mention only in test cases also
         test.only('test 4', async({})=>{
            console.log('test4');
        })
    
    })
test.beforeEach(async()=>{
    console.log('this is beforeEach hook..');

})
test.afterEach(async()=>{
    console.log('this is afterEach hook')
})