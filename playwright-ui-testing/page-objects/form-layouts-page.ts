import {Page } from "@playwright/test";

export class FormLayoutsPage{
private readonly page: Page

constructor(page: Page) {
        this.page = page

}

async submitUsingTheGridForm(email: string, password: string, optionText: string){
   const usingTheGrideForm = this.page.locator('nb-card', {hasText: 'Using the Grid'})
   await usingTheGrideForm.getByRole('textbox', {name: 'Email'}).fill(email)
   await usingTheGrideForm.getByRole('textbox', {name: 'Password'}).fill(password)
   await usingTheGrideForm.getByLabel(optionText).check({force:true})
   await usingTheGrideForm.getByRole('button', {name: 'Sign in'}).click()
}

async submitInlineForm(fullName: string, email: string, rememberMeCheckbox: boolean){
  const inlineForm  = this.page.locator('nb-card', {hasText: "Inline form"})
  await inlineForm.getByRole('textbox', {name: 'Jane Doe'}).fill(fullName)
  await inlineForm.getByRole('textbox', {name: 'Email'}).fill(email)
  if(rememberMeCheckbox){
    await inlineForm.getByRole('checkbox').check({force: true})
  }
  await inlineForm.getByRole('button', {name: 'Submit'}).click()
}

}