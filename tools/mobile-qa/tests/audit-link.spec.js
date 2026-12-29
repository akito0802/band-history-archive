import {test,expect} from '@playwright/test';
test('backup settings link opens isolated local audit',async({page})=>{
 await page.goto('/');
 await page.locator('nav [data-view="more"]').click();
 await page.locator('[data-go="settings"]').click();
 const link=page.getByRole('link',{name:'JSON整合性検査（別画面）'});
 await expect(link).toBeVisible();
 await expect(link).toHaveAttribute('href','./tools/data-audit/index.html');
 const url=await link.evaluate(a=>a.href);
 await page.goto(url);
 await page.locator('#sample').click();
 await expect(page.locator('#summary')).toContainText('エラー 1 / 注意 2');
});
