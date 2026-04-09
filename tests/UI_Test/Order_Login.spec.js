import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://secure.smartbearsoftware.com/samples/TestComplete11/WebOrders/Login.aspx?ReturnUrl=%2fsamples%2fTestComplete11%2fWebOrders%2fDefault.aspx');
  await page.getByRole('textbox', { name: 'Username:' }).click();
  await page.getByRole('textbox', { name: 'Username:' }).fill('Tester');
  await page.getByRole('textbox', { name: 'Password:' }).click();
  await page.getByRole('textbox', { name: 'Password:' }).fill('test');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.goto('http://secure.smartbearsoftware.com/samples/TestComplete11/WebOrders/Default.aspx');  await page.getByRole('link', { name: 'Order', exact: true }).click();
  await page.getByRole('textbox', { name: 'Quantity:*' }).fill('1');
   await page.getByRole('textbox', { name: 'Customer name:*' }).fill('ABC');
  await page.getByRole('textbox', { name: 'Street:*' }).fill('XYZ');
   await page.getByRole('textbox', { name: 'City:*' }).fill('Blore');
  await page.getByRole('textbox', { name: 'Zip:*' }).fill('560036');
  await page.getByRole('radio', { name: 'Visa' }).check();
  await page.getByRole('textbox', { name: 'Card Nr:*' }).fill('12344');
  await page.getByRole('textbox', { name: 'Expire date (mm/yy):*' }).fill('03/22');
  await page.getByRole('link', { name: 'Process' }).click();
   await expect(page.getByRole('strong')).toContainText('New order has been successfully added.');
  await page.getByRole('link', { name: 'Logout' }).click();
});