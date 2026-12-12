import { Locator, Page } from "@playwright/test";

export class NavigationPage{
    //readonly = „Wird einmal im Konstruktor festgelegt, danach nicht mehr änderbar.
    //  Das schützt vor Fehlern.“
    private readonly page: Page
    readonly formMenu:Locator;
    readonly formLayoutsmenu: Locator;
    readonly datesPickerMenu: Locator;
    readonly modalMenu: Locator;
    readonly toasterMenu:Locator;
    readonly tooltipMenu: Locator;
    readonly tablesMenu: Locator;
    readonly smartTableMenu: Locator;


    constructor(page: Page) {
        this.page = page;
        this.formMenu = page.getByText('Forms');
        this.formLayoutsmenu = page.getByText("Form Layouts")
        this.datesPickerMenu = page.getByText('Datepicker')
        this.modalMenu = page.getByText('Modal & Overlays');
        this.toasterMenu = page.getByText('Toastr');
        this.tooltipMenu = page.getByText('Tooltip');
        this.tablesMenu = page.getByText("Tables & Data");
        this.smartTableMenu = page.getByText('Smart Table');

    }

    async formLayoutsPage() {
    await this.selectGroupMenuItem("Forms")
    await this.formLayoutsmenu.click()
    }

 async datepickerPage() {
    await this.selectGroupMenuItem("Forms")
    await this.page.waitForTimeout(1000)
    await this.datesPickerMenu.click()
}
 async toasterPage(){

    await this.selectGroupMenuItem('Modal & Overlays')
    await this.toasterMenu.click()
 }
async tooltipsPage(){
await this.selectGroupMenuItem('Modal & Overlays')
await this.tooltipMenu.click()

}
async smartTablePage(){
    await this.selectGroupMenuItem('Tables & Data')
    await this.smartTableMenu.click()
}

private async selectGroupMenuItem(groupMenuTitle: string){
    const groupMenuItem = this.page.getByTitle(groupMenuTitle)
    const expandedState = await groupMenuItem.getAttribute('aria-expanded')
    if(expandedState == 'false'){
        await groupMenuItem.click()
    }

}


}












//In Playwright mit TypeScript begegnet dir der Konstruktor vor allem im Page Object Model (POM). 
// Dort schreibst du für jede Seite deiner Anwendung (z. B. Login-Seite) eine eigene Klasse, 
// und der Konstruktor bereitet diese Klasse für den Test vor.

// Seine Aufgabe dort:

// Er nimmt das page-Objekt von Playwright entgegen, damit die Klasse den Browser steuern kann.
// Er definiert die Locatoren (also die Elemente der Seite wie Eingabefelder und Buttons) an einer zentralen Stelle.




// Das Page Object Model (POM) ist ein Muster (Pattern), wie man Testcode ordentlich aufbaut.
//  Die Idee: Für jede Seite deiner Webanwendung gibt es eine eigene Klasse, und diese Klasse weiß,
//  wie man mit genau dieser Seite umgeht.
// Ein einfacher Vergleich
// Stell dir eine Fernbedienung vor. Du drückst auf „Lauter“ und musst nicht wissen, 
// welche Kabel und Chips im Fernseher dafür sorgen. 
// Die Fernbedienung versteckt die Technik und gibt dir einfache Knöpfe.