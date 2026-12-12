//https://bondaracademy.com/blog/how-to-use-getbyrole-in-playwright

import { expect, test} from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.getByText('Forms').click();
  await page.getByText('Form Layouts').click();

});

test('Locator Syntax Rules', async ({ page }) => {
  // find by Tag
  page.locator("input")

  // find by ID
  page.locator('#inputEmail1')

  // find by class value
  page.locator('.status-basic')

  // find by any attribute
  page.locator('[placeholder="Email"]')

  // find by full class value
  page.locator('.input-full-width size-medium status-basic shape-rectangle nb-transition')

// find by several selectors
page.locator('input[placeholder="Email"].status-basic')

// find by Xpath (NOT RECOMMENDED)
page.locator('//*[@id="inputEmail1"]')

// find by partial text match
page.locator(':text("Using")')

// find by exact text match
page.locator(':text-is("Using the Grid")')

});



test('User-visible locators', async({page}) =>{
  await page.getByRole('button', {name: 'Sign in'}).first().click()
  await page.getByRole('textbox', {name: 'Email'}).first().fill('test@test.com')
  await page.getByLabel("Email").first().fill('test@test.com')
  await page.getByPlaceholder('Jane Doe').fill('Artem Bondar')
  await page.getByText('Submit').first().click()
  await page.getByTestId('inputEmail1').fill("test@example.com")

  await page.getByTitle("IoT Dashboard").click()
  await page.locator('input[placeholder="Email"].status-basic').first().fill('test')
})

test('Locating child elements', async({page}) =>{

  await page.locator('nb-card').locator('nb-radio-group').locator(':text-is("Option 1")').click()
   await page.locator('nb-card nb-radio-group :text-is("Option 2")').click()

   await page.locator('nb-card').getByRole('button', {name: 'Sign in'}).first().click()
   // avoid using nth() when possible.
    await page.locator('nb-card').nth(3).getByRole('button').click()
})

test('Locating parent elements', async({page}) => {
  await page.locator('nb-card', {hasText: 'Using the Grid'}).getByRole('button').click()
  await page.locator('nb-card', {has: page.locator('#inputEmail1')}).getByRole('button').click()
  
  await page.locator('nb-card').filter({hasText: "Using the Grid"}).getByRole('button').click()

  await page.locator('nb-card')
  .filter({has: page.locator('nb-checkbox')})
  .filter({hasText: 'Sign in'})
  .getByLabel('Email')
  .fill('test@example.com')

    // Find the parent element of a specific child element using Bach XPath
  await page.getByText('Using the Grid').locator('..').getByRole('button').click()

})
//Das Problem ist, dass die sichtbare Checkbox-Oberfläche (<span class="custom-checkbox">) die Klicks abfängt,
//  während das echte <input type="checkbox"> visuell versteckt ist (visually-hidden). 
// Deshalb kann check() den Klick nicht direkt auf das Input ausführen.
test('Testfall1', async({page}) =>{

//await page.locator('nb-card').filter({hasText: "Basic form"}).getByRole('checkbox', {name: 'Check me out'}).check({ force: true })

await page.locator('nb-card').locator('nb-card-body').locator(':text-is("Check me out")').click()


})

test('Reusing locators', async({page}) => {

const basicFormSection = page.locator('nb-card', {hasText: 'Basic form'})
const emailInputField = basicFormSection.getByLabel('Email')

await emailInputField.fill('test@test.com')
await basicFormSection.getByLabel('Password').fill('playwright')
await basicFormSection.locator('nb-checkbox').click()
await basicFormSection.getByRole('button').click()


await expect(emailInputField).toHaveValue('test@test.com')
})

test('Extracting values', async({page}) => {
//extracting text
const basicFormSection = page.locator('nb-card', {hasText: 'Basic form'})
const submitButtontext = await basicFormSection.getByRole('button').textContent()
console.log(submitButtontext)
expect(submitButtontext).toEqual('Submit')

//extract multiple text values
const allRadioButtonValues = await page.locator('nb-radio').allTextContents()
console.log(allRadioButtonValues)
expect(allRadioButtonValues).toContain('Option 1')

//extract input field values
const Emailfield = basicFormSection.getByRole('textbox', {name: 'Email'})
await Emailfield.fill('test@test.com')
const emailFieldValue = await Emailfield.inputValue()
console.log(emailFieldValue)

//extract attribute value
const emailPlaceholder = await Emailfield.getAttribute('placeholder')
console.log(emailPlaceholder)

})

test('Assertions', async({page}) =>{

const basicFormSectionButton = page.locator('nb-card', {hasText: 'Basic form'}).getByRole('button')

//Generic assertions
const value = 5
expect(value).toEqual(5)

const submitButtonText = await basicFormSectionButton.textContent()
expect(submitButtonText).toEqual('Submit')

//locator assertion
await expect(basicFormSectionButton).toHaveText('Submit')

//Soft assertion
// use soft assertion when you want to continue the test even if the assertion fails. 
// It will log the failure but not stop the test execution.
await expect.soft(basicFormSectionButton).toHaveText('Submitxxxx')
await basicFormSectionButton.click()

})





    
