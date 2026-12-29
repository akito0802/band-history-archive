import {test,expect} from '@playwright/test';
test('archive settings opens read-only backup audit',async({page,context})=>{
 await context.route('**/*',route=>new URL(route.request().url()).origin==='http://127.0.0.1:4173'?route.continue():route.abort());
 await page.goto('/');
 await page.locator('button[data-view="more"]').click();
 await page.locator('button[data-go="settings"]').click();
 const link=page.getByRole('link',{name:'バックアップ検査を開く'});
 await expect(link).toBeVisible();
 await expect(link).toHaveAttribute('href','./tools/data-audit/index.html');
 const popupPromise=page.waitForEvent('popup');
 await link.click();const popup=await popupPromise;
 await expect(popup.getByRole('heading',{name:'バックアップ整合性検査'})).toBeVisible();
 await popup.locator('#sample').click();
 await expect(popup.locator('#summary')).toContainText('エラー 1 / 注意 2');
 await expect(page.getByRole('heading',{name:'設定・データ管理'})).toBeVisible();
});
