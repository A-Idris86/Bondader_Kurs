import { test} from '../fixture';
import { PageManager } from '../page-objects/page-manager';
import {faker} from'@faker-js/faker'


test('Navigate to form layouts page', async ({pom}) => {
    
    await pom.navigateTo.formLayoutsPage()
    await pom.navigateTo.datepickerPage()
    await pom.navigateTo.toasterPage()
    await pom.navigateTo.tooltipsPage()
    await pom.navigateTo.smartTablePage()
  
})

test.only ('Parametrized page object methods', async({pom}) =>{
    
    const randomFullName = faker.person.fullName()
    const randonEmail = faker.internet.email({provider: 'test.com'})

  await pom.navigateTo.formLayoutsPage()
  await pom.formLayoutsPage.submitUsingTheGridForm(process.env.TEST_USER_EMAIL!, process.env.TEST_USER_PASSWORD!, 'Option 2')
  //await page.waitForTimeout(500)
  //await page.screenshot({path: 'screenshots/fomlayoutsPage.png'})
//   const formLayoutPageBuffer = await page.screenshot()
//   console.log(formLayoutPageBuffer.toString('base64'))
  await pom.formLayoutsPage.submitInlineForm(randomFullName, randonEmail, false)
    //await pom.navigateTo.datepickerPage()
    //await pom.datepickerPage.selectCommonDatepickerDateFromToday(5)


})

