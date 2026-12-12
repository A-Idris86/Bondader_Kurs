import { test, expect, request } from '@playwright/test';
//await page.route(url, handler)
//Damit registrierst du einen Interceptor für Netzwerk-Requests. Jedes Mal, wenn die Seite einen Request an https://conduit-api.bondaracademy.com/api/tags schickt, 
// fängt Playwright ihn ab und ruft deine Handler-Funktion auf. Der Request geht dann nicht automatisch an den Server, sondern du entscheidest, was passiert.


test('has Titel', async ({ page }) => {
  await page.route("https://conduit-api.bondaracademy.com/api/tags", async (route) => {
    const tags = {
      "tags": [
          "Automation",
          "Playwright",
          "Chater"
      ]
    }
    await route.fulfill({
    // body : JSON.stringify(tags),
    json : tags
    })

  })

  await page.route('*/**/api/articles*', async route =>{
    const response = await route.fetch()
    const responseJSON = await response.json()
    responseJSON.articles[0].title = 'This is a Mock for the articles'
    responseJSON.articles[0].description = 'This is a Mock for the description'
    await route.fulfill({
      json: responseJSON

    })

  })

  await page.goto('https://conduit.bondaracademy.com/');


  await expect(page.locator('.navbar-brand')).toHaveText(/conduit/);
  await expect(page.locator('.sidebar .tag-pill')).toContainText(["Automation", "Playwright", "Chater"])
  await expect(page.locator('.preview-link h1').first()).toContainText('This is a Mock for the articles')
  await expect(page.locator('.preview-link p').first()).toContainText('This is a Mock for the description')

});

test('Delete article', async({page, request}) =>{
  const loginResponse = await request.post('https://conduit-api.bondaracademy.com/api/users/login', {
    data: {
    "user": {
        "email": "testschweiz12@123.ch",
        "password": "testtest"
    }

    }
  })
expect(loginResponse.status()).toEqual(200)
const responseLoginJSON = await loginResponse.json()
const token = responseLoginJSON.user.token
console.log(token)

const newArticelResponse = await request.post('https://conduit-api.bondaracademy.com/api/articles/',{
  data: {
    "article": {
        "title": "testtets12",
        "description": "test",
        "body": "test",
        "tagList": []
    }
},
headers: {
  'Authorization': `Token ${token}`
}

})
 expect(newArticelResponse.status()).toEqual(201)

 await page.goto('https://conduit.bondaracademy.com/')
 await expect(page.locator('.preview-link h1').first()).toContainText('testtets12')
 await page.locator('.preview-link h1').first().click()
 await page.locator('.btn-outline-danger').nth(1).click()
 await expect(page.locator('.preview-link h1').first()).not.toContainText("testtets12")

})

test('Create article and delete with API', async({page, request}) =>{
await page.goto('https://conduit.bondaracademy.com/')

 await page.getByText(' New Article ').click()
 await page.getByRole('textbox', {name:'Article Title' }).fill('Playwright ist awesome')
 await page.getByRole('textbox', {name:"What's this article about?" }).fill('we can use APIs in Playwright')
 await page.getByRole('textbox', {name:"Write your article (in markdown)" }).fill('Automate any web application')
 await page.getByRole('button', {name:' Publish Article ' }).click()
 const createArticleResponse = await page.waitForResponse('https://conduit-api.bondaracademy.com/api/articles/')
 const articelResponseJSON = await createArticleResponse.json()
 const slugID = articelResponseJSON.article.slug

 const loginResponse = await request.post('https://conduit-api.bondaracademy.com/api/users/login', {
    data: {
    "user": {
        "email": "testschweiz12@123.ch",
        "password": "testtest"
    }

    }
  })
expect(loginResponse.status()).toEqual(200)
const responseLoginJSON = await loginResponse.json()
const token = responseLoginJSON.user.token

const deleteResponse = await request.delete(`https://conduit-api.bondaracademy.com/api/articles/${slugID}`, {
headers: {

  Authorization: `Token ${token}`
}


})

expect (deleteResponse.status()).toEqual(204)

    
  })

























// Dieser Test öffnet die Conduit-Demo-App, ersetzt dabei die echte Tag-Liste vom Server durch eigene Fake-Daten und prüft anschließend, ob die Seite genau diese Tags anzeigt.

// beforeEach: Vorbereitung vor jedem Test

// Zuerst wird mit page.route die Anfrage an https://conduit-api.bondaracademy.com/api/tags abgefangen. 
// Das ist der API-Endpunkt, von dem die App normalerweise die beliebten Tags für die Seitenleiste lädt. 
// Statt die Anfrage an den Server weiterzuleiten, beantwortet der Handler sie mit route.fulfill selbst,
//  und zwar mit einem Objekt, das drei Tags enthält: „Automation“, „Playwright“ und „Chater“.

// Die Option json: tags sorgt dafür, dass Playwright das Objekt automatisch in JSON umwandelt und den passenden Content-Type-Header setzt. 
// Die auskommentierte Zeile body: JSON.stringify(tags) wäre die manuelle Variante davon; beide liefern denselben Inhalt, json ist einfach kürzer.

// Erst danach navigiert page.goto zur Startseite. Die Reihenfolge ist wichtig: Weil die Route vor dem Laden der Seite registriert wird, 
// wird die Tag-Anfrage schon beim ersten Laden abgefangen.

// Der eigentliche Test has text

// Die erste Prüfung stellt sicher, dass das Logo-Element .navbar-brand den Text „conduit“ enthält. 
// Durch den regulären Ausdruck /conduit/ reicht es, wenn das Wort irgendwo im Text vorkommt (Groß- und Kleinschreibung zählt allerdings).

// Die zweite Prüfung sucht alle Tag-Elemente .tag-pill in der Seitenleiste .sidebar und kontrolliert mit toContainText, 
// dass sie die drei gemockten Tags in dieser Reihenfolge enthalten. Da die App die Tags jetzt nicht vom echten Server, sondern aus dem Mock bekommt, beweist der Test, dass das Abfangen funktioniert hat und die Oberfläche die gelieferten Daten korrekt darstellt.

// Warum man das so macht

// Die echten Tags auf dem Server können sich jederzeit ändern, dann würde ein Test mit festen Erwartungswerten plötzlich fehlschlagen. Durch das Mocken ist das Ergebnis immer gleich, der Test wird stabil und unabhängig vom Zustand der Datenbank. 
// Eine kleine Anmerkung am Rande: „Chater“ ist vermutlich ein Tippfehler für „Chatter“, stört aber nicht, solange der Wert im Mock und in der Erwartung identisch ist.



// Ehrlich gesagt ist dieser konkrete Test vor allem ein Lernbeispiel. Er stammt aus einem Kurs (Bondar Academy) und zeigt, wie page.route funktioniert. Das Prinzip dahinter ist in echten Projekten aber sehr nützlich, und zwar aus mehreren Gründen.

// Das Frontend isoliert testen

// Der Test prüft nicht, ob der Server die richtigen Tags liefert, sondern ob die Oberfläche Tags, die sie bekommt, korrekt anzeigt. Fällt der Test durch, weißt du sofort: Das Problem liegt im Frontend, nicht im Backend, nicht in der Datenbank, nicht im Netzwerk. Ohne Mock könnte ein Fehlschlag viele Ursachen haben, und die Fehlersuche wird mühsam.

// Stabile, vorhersehbare Daten

// Auf einer echten Plattform ändern sich die Daten ständig: Nutzer schreiben neue Artikel, beliebte Tags verschieben sich. Ein Test, der feste Tags erwartet, würde ohne Mock irgendwann grundlos rot werden. Solche „flaky“ Tests sind in der Praxis ein großes Ärgernis, weil man ihnen nicht mehr vertraut. Mit dem Mock liefert der Test jedes Mal dasselbe Ergebnis.

// Fälle testen, die man sonst kaum herstellen kann

// Hier liegt oft der größte Nutzen. Mit route.fulfill kannst du ganz einfach simulieren, was passiert, wenn die Tag-Liste leer ist, wenn ein Tag einen sehr langen Namen oder Sonderzeichen hat, wenn der Server einen Fehler 500 zurückgibt oder wenn die Antwort sehr lange dauert. Zeigt die App dann eine sinnvolle Meldung, einen Ladeindikator, oder stürzt sie ab? Auf einem echten Server müsstest du solche Zustände mühsam herbeiführen oder könntest es gar nicht.

// Unabhängigkeit vom Backend

// Manchmal ist das Backend noch nicht fertig, gerade nicht erreichbar oder in der Testumgebung instabil. Das Frontend-Team kann trotzdem weiterarbeiten und testen, solange klar ist, wie die API-Antworten aussehen werden.

// Geschwindigkeit

// Gemockte Antworten kommen sofort, ohne Netzwerk und ohne Datenbankabfrage. Bei hunderten Tests summiert sich das spürbar.

// Wo die Grenze liegt

// Ein gemockter Test kann nicht feststellen, ob die echte API funktioniert. Ändert das Backend zum Beispiel das Format und liefert statt tags plötzlich tagList, bleibt dieser Test grün, obwohl die echte Seite kaputt ist. Deshalb kombiniert man solche Tests in der Praxis mit anderen: API-Tests, die das Backend direkt prüfen, und einigen End-to-End-Tests ohne Mocks, die das Zusammenspiel aller Teile absichern.


//fulfill()
    //   GET /api/tags
    //       ↓
    //   Playwright hält an
    //       ↓
    //   route.fulfill()
    //       ↓
    //   Playwright antwortet selbst
    //       ↓
    //   Echter Server wird nie kontaktiert

  //   Das ist Mocking: Du simulierst eine API-Antwort, ohne dass der echte Server beteiligt ist. fulfill() kann 
  //   Statuscode,









  // abort(): blockieren
    //     text
    //   GET /api/tags
    //       ↓
    //   Playwright hält an
    //       ↓
    //   route.abort()
    //       ↓
    //   Anfrage schlägt fehl
    //       ↓
    //   Seite kann z. B. eine Fehlermeldung zeigen

    //   Das ist nützlich, um zu testen, wie deine App mit einem Netzwerkfehler, Timeout oder Serverausfall umgeht.

  // continue(): weiterleiten
    //   text
    //   GET /api/tags
    //       ↓
    //   Playwright hält an
    //       ↓
    //   route.continue()
    //       ↓
    //   Echter Server wird aufgerufen
    //       ↓
    //   Echte Server-Antwort kommt zurück

    //   Hier geht die Anfrage weiterhin an den echten Server, aber mit einem zusätzlichen Header. 
    //   continue() erlaubt optional Änderungen an URL, HTTP-Methode, Headern und POST-Daten.

      //     | Methode          | Bedeutung                                                 | Was passiert mit dem echten Server? |
      // | ---------------- | --------------------------------------------------------- | ----------------------------------- |
      // | route.continue() | Anfrage an den echten Server weiterleiten                 | Ja                                  |
      // | route.fulfill()  | Playwright antwortet selbst mit einer künstlichen Antwort | Nein                                |
      // | route.abort()    | Anfrage blockieren bzw. Fehler simulieren                 | Nein                                |