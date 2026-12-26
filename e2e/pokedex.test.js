import { test, describe, expect } from '@playwright/test'
import { CleanPlugin } from 'webpack'

describe('Pokedex', () => {
  test('front page can be opened', async ({ page }) => {
    
     await page.goto('')
    await expect(page.getByText('ivysaur')).toBeVisible()
    await expect(page.getByText('Pokémon and Pokémon character names are trademarks of Nintendo.')).toBeVisible()
  })
  test('ivysaur page can be opened', async ({ page }) => {
    await page.goto('http://localhost:8080/pokemon/ivysaur')
   await expect(page.getByText('ivysaur')).toBeVisible()
   await expect(page.getByText('chlorophyll')).toBeVisible()
 })

 test.only('venusaur page can be opened', async ({ page }) => {
  console.log(page)
  await page.goto('http://localhost:8080/pokemon/fearow')
 await expect(page.getByText('keen eye')).toBeVisible()
 await expect(page.getByText('sniper')).toBeVisible()
})
})