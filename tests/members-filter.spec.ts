import { test } from '../data/fixtures';

test.describe('Member filtering scenario', () =>{
    test('Filter members by name', async({ memberPage })=>{       

        await memberPage.open();
        await memberPage.filterByName('zara');
        await memberPage.expectResult(2);        
        
    });
    
})