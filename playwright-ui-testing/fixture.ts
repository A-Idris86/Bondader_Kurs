// In Playwright Test (JavaScript/TypeScript) sind Fixtures das zentrale
//  Konzept: Alles, was ein Test braucht, bekommt er als Fixture. 
//  Statt beforeEach/afterEach gibst du im Test einfach an, was du brauchst, 
//  und Playwright baut es auf und räumt es danach wieder ab.
import{test as base} from '@playwright/test'
import { PageManager } from './page-objects/page-manager'

type FixtureTypes = {
    pom: PageManager
}

export const test =base.extend<FixtureTypes>({
    pom: async({page}, use) =>{
        await page.goto('/')
        const manager = new PageManager(page)
        await use(manager)
    }




})

