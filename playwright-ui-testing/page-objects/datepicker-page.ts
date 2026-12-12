import {Page, expect } from "@playwright/test";

export class DatepickerPage{
private readonly page: Page

constructor(page: Page) {
        this.page = page

}
async selectCommonDatepickerDateFromToday(daysFromToday: number){

 const calenderInputField = this.page.getByPlaceholder('Form Picker')
    await calenderInputField.click()

    const date = new Date(); //Zeile 1: new Date() erstellt das heutige Datum, zum Beispiel den 18. November 2026.
    date.setDate(date.getDate()+daysFromToday)
    const expectedDay = date.getDate().toString()
    const expectedMonth = date.toLocaleString('En-US', {month: 'short'})
    const expectedMonthLong = date.toLocaleString('En-US', {month: 'long'})
    const expectedYear = date.getFullYear()
    const expectedDate = `${expectedMonth} ${expectedDay}, ${expectedYear}`

    let currentMonthAndYear = await this.page.locator('nb-calendar-view-mode').textContent()
        const expecterMonthAndYear = `${expectedMonthLong} ${expectedYear}`
        while(!currentMonthAndYear?.includes(expecterMonthAndYear)) {
            await this.page.locator('.next-month').click()
            currentMonthAndYear = await this.page.locator('nb-calendar-view-mode').textContent()
        }
    

    await this.page.locator('.day-cell:not(.bounding-month)').getByText(expectedDay, { exact: true }).click()
    await expect(calenderInputField).toHaveValue(expectedDate)


}









}
