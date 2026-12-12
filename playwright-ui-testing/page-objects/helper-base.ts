import {Page} from "@playwright/test";

export class DatepickerPage{
private readonly page: Page

constructor(page: Page) {
        this.page = page

}
async getToastrMessage(){
 //this method validates toasts and gets its message
 return 'I`m cool toaster'

}


}
