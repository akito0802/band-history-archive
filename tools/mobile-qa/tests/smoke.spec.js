import {test,expect} from '@playwright/test';
test('archive loads in mobile WebKit',async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.route('**/*',route=>new URL(route.request().url()).origin==='http://127.0.0.1:4173'?route.continue():route.abort());
 const response=await page.goto('/',{waitUntil:'domcontentloaded'});
 expect(response?.ok()).toBeTruthy();
 await expect(page).toHaveTitle(/Band History Archive/);
 await expect(page.locator('#app')).not.toBeEmpty();
 await expect(page.locator('#modeButton')).toBeVisible();
 await expect(page.locator('.bottom')).toBeVisible();
 expect(await page.evaluate(()=>window.innerWidth)).toBeLessThan(500);
 expect(errors).toEqual([]);
});
