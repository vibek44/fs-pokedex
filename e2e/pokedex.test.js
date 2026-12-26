import { test, describe, expect } from '@playwright/test'


describe('Pokedex', () => {
  test('front page can be opened', async ({ page }) => {
    await page.goto('')
    await expect(page.getByText('ivysaur')).toBeVisible()
    await expect(page.getByText('Pokémon and Pokémon character names are trademarks of Nintendo.')).toBeVisible()
  })
  test('ivysaur page can be opened', async ({ page }) => {
    await page.goto('')
    await page.getByRole('link',{name:'ivysaur'}).click()
    await expect(page).toHaveURL(/.*ivysaur/)
    await expect(page.getByText('chlorophyll',{exact:true})).toBeVisible()
 })


})