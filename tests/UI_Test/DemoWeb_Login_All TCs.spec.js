
import { readFileSync } from "fs"; //to read any file and to read data from external file its like import..
import { test, expect } from "@playwright/test";

// Reads the JSON file and saves it
let objects = readFileSync("./tests/TestData/Demoweb_Login_All_TCs.json");
const users = JSON.parse(objects);

for (const record of users) {
  test(`Demoweb: ${record.test_case}`, async ({ page }) => {
   // console.log(record.email, record.password, record.exp_result);

    await page.goto(
      "https://demowebshop.tricentis.com/login"
    );
     await page.getByRole('textbox', { name: 'Email:' }).fill(record.email);
    //await page.getByPlaceholder("Username").fill(record.name);
   // await page.getByPlaceholder("Password").fill(record.password);
   await page.getByRole('textbox', { name: 'Password:' }).fill(record.password);
   await page.getByRole('button', { name: 'Log in' }).click(); 
   await page.pause()
   //await page.getByRole("button", { name: "Login" }).click();
    let msg;
    if ("Log out" == record.exp_result) {
      
      msg = page.getByRole('link',{name:Logout})
      //msg = page.locator("//h6[text()='Dashboard']");
      await expect(msg).toHaveText(record.exp_result);
      //logout
      //await page.locator("//i[@class='oxd-icon bi-caret-down-fill oxd-userdropdown-icon']").click();
      await page.getByRole('link', { name: 'Log out' }).click();
      //await page.getByRole("menuitem", { name: "Logout" }).click();
      await page.waitForLoadState();

    }
    else if('Required' == record.exp_result)
      {
        //msg = page.locator("//span[text()='Required']");
        msg = page.getByText('No customer account found')
        await expect(msg).toHaveText(record.exp_result);

      }
     else
      {
      
      msg = await page.getByText('The credentials provided are incorrect')
      await expect(msg).toHaveText(record.exp_result);
    }
     //console.log(msg)
  });
}
