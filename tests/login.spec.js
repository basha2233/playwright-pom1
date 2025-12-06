import{test,expect} from'@playwright/test';
import{Loginpage} from'../pages/login.js';

test('Login Test',async({page})=>{
    const loginpage = new Loginpage(page);
    await page.goto('https://www.saucedemo.com/');
    await loginpage.login('standard_user','secret_sauce');
    await page.pause();
    
});
