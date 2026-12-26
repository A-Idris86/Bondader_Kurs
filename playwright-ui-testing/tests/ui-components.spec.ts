import { expect, test} from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');

})
//test.describe ist eine Möglichkeit, mehrere Tests in einer Gruppe zu packen.

//Ein Vergleich: Stell dir einen Ordner auf deinem Computer vor.
//  Du legst alle Dateien zu einem Thema in denselben Ordner, damit es ordentlich ist. 
// describe ist so ein Ordner für Tests.

test.describe('FormLayouts page', () =>{
    test.describe.configure({retries:2})
    test.beforeEach(async({page}) =>{
        await page.getByText('Forms').click()
        await page.getByText('Form Layouts').click()
})
test('Input fields', async({page}) =>{
    const usingTheGrideMailInput = page.locator('nb-card', {hasText: 'Using the Grid'}).getByRole('textbox', {name: 'Email'})
    await usingTheGrideMailInput.fill('test@test.com')
    await usingTheGrideMailInput.clear()
    await usingTheGrideMailInput.pressSequentially('test2@test.com', {delay:500})

    //extract the value
    const inputValue = await usingTheGrideMailInput.inputValue()
    console.log(inputValue)
    //inputValue() ist eine Methode in Playwright, mit der du den Text auslesen kannst, der gerade in einem Eingabefeld steht.
    // assertions
    await expect(usingTheGrideMailInput).toHaveValue('test2@test.com')
    await expect(usingTheGrideMailInput).toHaveValue(/test.com/)

})
test('radio buttons', async({page}) =>{
    const usingTheGridForm = page.locator('nb-card', {hasText: 'Using the Grid'})

    await usingTheGridForm.getByLabel('Option 1').check({force:true})
    await usingTheGridForm.getByRole('radio', {name: 'Option 2'}).check({force:true})

    const radioStatus = await usingTheGridForm.getByRole('radio', {name: 'Option 2'}).isChecked()
    expect(radioStatus).toBeTruthy()

    await expect(usingTheGridForm.getByRole('radio', {name: 'Option 2'})).toBeChecked()
    await expect(usingTheGridForm.getByRole('radio', {name: 'Option 1'})).not.toBeChecked()

})
// test
})

test('Checkboxes', async({page}) =>{
    await page.getByText('Modal & Overlays').click()
    await page.getByText('Toastr').click()
    await page.getByRole('checkbox', { name: 'Prevent arising of duplicate toast' }).click({force:true}) 
    //.check() Kurz gesagt: Bei Checkboxen nimmst du am besten check() und uncheck(). 
    // Dann ist egal, wie die Checkbox vorher aussah, und dein Test ist stabiler.
   
 const allBoxes = page.getByRole('checkbox')
 //locator.all() gibt dir alle Elemente, die zu einem Locator passen, als Liste zurück. 
 // Damit kannst du jedes Element einzeln durchgehen.
 for(const box of await allBoxes.all()){
    await box.check({force:true})
    await expect(box).toBeChecked()
 }

 //alternativ
for (let i = 0; i < await allBoxes.count(); i++) {
            const box = allBoxes.nth(i)
            await box.check({force : true})
            await expect(box).toBeChecked()
        }


})
   test('Lists and dropdowns', async({page}) =>{
    await page.getByText('Modal & Overlays').click()
    await page.getByText('Toastr').click()
 // Standard dropdown
 //Eine Combobox ist ein Auswahlfeld, also eine Liste, aus der du etwas auswählst. 
 // Meistens nennt man das auch Dropdown: Du klickst darauf, eine Liste klappt auf, und du wählst einen Eintrag.
 // await page.locator('.ng-untouched.ng-pristine.ng-valid').nth(4).click()
 // Standard dropdown with <select> tagname
    await page.locator('.form-group', {hasText: 'Toast type'}).getByRole('combobox').selectOption('info')
    await expect(page.getByRole('combobox')).toHaveValue('info')
    
//custom dropdowns

    await page.locator('.form-group', {hasText: 'Position:' }).locator('nb-select').click()
    await page.getByRole('list').getByText('bottom-right').click()
    //list ist die ganze Liste, listitem ist ein einzelner Eintrag darin.
    await expect(page.locator('.form-group', {hasText: 'Position:' }).locator('nb-select')).toHaveText('bottom-right')
       // getByRole('list') findet die ganze Liste — zum Beispiel <ul> oder <ol>.
        // getByRole('listitem') findet ein einzelnes Listenelement — zum Beispiel <li>
    //looping though the list
    const positionDropDownField = page.locator('.form-group', {hasText: 'Position:' }).locator('nb-select')
    await positionDropDownField.click()
    const allListValues = await page.locator('nb-option').allTextContents()
    console.log(allListValues)
    for (const listValue of allListValues){
        await page.locator('nb-option', {hasText: listValue}).click()
        await expect(positionDropDownField).toHaveText(listValue)
        await positionDropDownField.click()
    }
    })

//fn dann wird f8 angezeigt
test('tooltips', async({page})=>{
await page.getByText('Modal & Overlays').click()
await page.getByText('Tooltip').click()
await page.getByRole('button', { name: 'Top' }).hover();
await page.pause();
await expect(page.getByRole('tooltip')).toHaveText('This is a tooltip')

})
//Ein Event Listener ist wie ein Aufpasser: Er wartet darauf, dass etwas Bestimmtes passiert, 
// und führt dann deinen Code aus.

//Ein Vergleich: Eine Türklingel. Du sagst: „Wenn es klingelt, öffne ich die Tür.
// “ Das Klingeln ist das Event (Ereignis), und du bist der Listener (Zuhörer).

test('dialog box event Listner', async({page}) =>{
    await page.getByText("Tables & Data").click()
    await page.getByText('Smart Table').click()

    page.on('dialog', dialog => {
    expect(dialog.message()).toEqual('Are you sure you want to delete?')
    dialog.accept()
    } )
     await page.locator('tr', {hasText: 'mdo@gmail.com'}).locator('.nb-trash').click()
     await expect(page.locator('tr', {hasText: 'mdo@gmail.com'})).not.toBeVisible()


})

test('web tables', async({page}) =>{
    await page.getByText("Tables & Data").click()
    await page.getByText('Smart Table').click()

    //1 how to select row by any visible text

    const tableRowByEmail = page.getByRole('row', {name: "twitter@outlook.com"})
    await tableRowByEmail.locator('.nb-edit').click()
    //await tableRowByEmail.getByPlaceholder('Age').fill('35')
    await page.locator('tbody').getByPlaceholder('Age').fill('35')
    await page.locator('tbody').locator('.nb-checkmark').click()
    //await tableRowByEmail.locator('.nb-checkmark').click()
    await expect(tableRowByEmail.locator('td').last()).toHaveText('35')

    //2 get row by a specific column value
    const tableRowByID = page.getByRole('row').filter({has: page.getByRole('cell').nth(1).getByText('10')})
    await tableRowByID.locator('.nb-edit').click()
    await page.locator('tbody').getByPlaceholder('E-mail').fill('test@test.com')
    await page.locator('tbody').locator('.nb-checkmark').click()
    await expect(tableRowByID.locator('td').nth(5)).toHaveText('test@test.com')
    
   //3 loop through table rows
    //tr = table row = eine Zeile der Tabelle (waagerecht)
    //td = table data = eine einzelne Zelle in einer Zeile
    // tr: row(Reihe) - td: cell und th: columnheader
    const ages = ['20', '30', '40', '200']
    for (let age of ages){
     await page.getByPlaceholder('Age').fill(age)
     if(age == "200"){
        await expect(page.locator('tbody')).toContainText(' No data found ')
        //await expect(page.getByText('No data found')).toBeVisible();
     }else{
    await expect(page.locator('tbody tr').first().locator('td').last()).toHaveText(age)
    const allTableRows = await page.locator('tbody tr').all()
    for(let row of allTableRows){
        await expect(row.locator('td').last()).toHaveText(age)
    }
        
     }
   }

})

test ('datepicker', async({page}) =>{
    await page.getByText('Forms').click()
    await page.getByText('Datepicker').click()

    const calenderInputField = page.getByPlaceholder('Form Picker')
    await calenderInputField.click()

    const date = new Date(); //Zeile 1: new Date() erstellt das heutige Datum, zum Beispiel den 18. November 2026.
    date.setDate(date.getDate()+40)
//Zeile 2: Diese Zeile hat zwei Teile, die man von innen nach außen liest:
// date.getDate() holt den heutigen Tag, also 18.
// + 10 rechnet 10 dazu, das ergibt 28.
// date.setDate(28) stellt das Datum auf den 28. November um.--> setze das Datum auf 
// Das Datum in date ist jetzt also 10 Tage in der Zukunft.
    const expectedDay = date.getDate().toString()
    const expectedMonth = date.toLocaleString('En-US', {month: 'short'})
    const expectedMonthLong = date.toLocaleString('En-US', {month: 'long'})
    const expectedYear = date.getFullYear()
    const expectedDate = `${expectedMonth} ${expectedDay}, ${expectedYear}`

    let currentMonthAndYear = await page.locator('nb-calendar-view-mode').textContent()
        const expecterMonthAndYear = `${expectedMonthLong} ${expectedYear}`
        while(!currentMonthAndYear?.includes(expecterMonthAndYear)) {
            await page.locator('.next-month').click()
            currentMonthAndYear = await page.locator('nb-calendar-view-mode').textContent()
        }
    

    await page.locator('.day-cell:not(.bounding-month)').getByText(expectedDay, { exact: true }).click()
    await expect(calenderInputField).toHaveValue(expectedDate)


})

//.evaluate() führt eigenen JavaScript-Code direkt im Browser aus, also innerhalb der Webseite.
//Ein Vergleich: Normalerweise steuert Playwright die Seite von außen, wie eine Person, die klickt und tippt. 
// Mit evaluate schickst du einen kleinen Helfer in die Seite hinein, der dort Dinge erledigt und dir das Ergebnis zurückbringt.

test('sliders', async({page}) =>{
//1 setting the attribute values

const tempGauge = page.locator('[tabtitle="Temperature"] ngx-temperature-dragger circle')
await tempGauge.evaluate(element=> {

    element.setAttribute('cx', '228.495')
    element.setAttribute('cy', '228.495')
})

await tempGauge.click() 

//2 mouse movement
const tempBox = page.locator('[tabtitle="Temperature"] ngx-temperature-dragger')
    await tempBox.scrollIntoViewIfNeeded()

    // const box = await tempBox.boundingBox()
    // const x = box?.x + box?.width / 2
    // const y = box?.y + box?.height / 2
    // await page.mouse.move(x,y)
    // await page.mouse.down()
    // await page.mouse.move(x+100, y)
    // await page.mouse.move(x+100, y+100)
    // await page.mouse.up()

    // await expect(tempBox).toContainText('30')

})

//iframe steht für inline frame. Das ist eine Webseite innerhalb einer anderen Webseite.

test('iFrames', async({page}) => {
    await page.getByText('Modal & Overlays').click()
    await page.getByText('Dialog').click()

    const frameLocator = page.frameLocator('[data-cy="esc-close-iframe"]')
    await frameLocator.getByRole('button', {name: "Open Dialog with esc close" }).click()

})

test ('Drag & drop', async({page}) =>{
    await page.getByText('Extra Components').click()
    await page.getByText('Drag & Drop').click()

    //1
    await page.getByText(' Feed the dog ').dragTo(page.locator('#drop-list'))
    //2
    await page.getByText(' Get groceries ').hover()
    //Finde das Element mit dem Text „Get groceries“ und fahre mit der Maus darüber. 
    // Die Maus steht jetzt auf dem Element, das verschoben werden soll.
    //Die Leerzeichen vor und nach dem Text sind übrigens nicht schlimm. Playwright ignoriert Leerzeichen am Anfang und Ende.
    await page.mouse.down()
    //Drücke die Maustaste und halte sie gedrückt. Das Element ist jetzt „gepackt“.
    await page.locator('#drop-list').hover()
    //Bewege die Maus, mit gedrückter Taste, zum Element mit der ID drop-list.
    //  Das ist das Ziel, also die Liste, in die das Element soll. Das # bedeutet „ID“.
    await page.mouse.up()
    //Lass die Maustaste los. Das Element wird in der neuen Liste abgelegt.



}
)