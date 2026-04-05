const { test, expect } = require('@playwright/test');
// Import Playwright test tools

async function login(page) {
  // Helper function - reusable login steps
  // Instead of repeating login code in every test
  // we write it once here and call it anywhere!

  await page.goto('https://www.saucedemo.com');
  // Open SauceDemo website

  await page.getByPlaceholder('Username').fill('standard_user');
  // Fill username field

  await page.getByPlaceholder('Password').fill('secret_sauce');
  // Fill password field

  await page.getByRole('button', { name: 'Login' }).click();
  // Click Login button
}

test('Login to the shop', async ({ page }) => {
  // TEST 1: Valid login should redirect to products page

  await login(page);
  // Call login helper function

  await expect(page).toHaveURL(/inventory/);
  // Verify URL contains 'inventory' = products page loaded

  console.log('Login successful!');
});

test('Products are visible after login', async ({ page }) => {
  // TEST 2: Products should be visible after login

  await login(page);
  // Login first

  const products = page.locator('.inventory_item');
  // Find all product elements on page
  // '.inventory_item' = CSS class of each product card

  const count = await products.count();
  // Count how many products found

  expect(count).toBeGreaterThan(0);
  // Verify at least 1 product exists

  console.log(`Found ${count} products!`);
});

test('Add a product to cart', async ({ page }) => {
  // TEST 3: Should be able to add product to cart

  await login(page);
  // Login first

  await page.locator('.inventory_item button').first().click();
  // Click first "Add to cart" button on page
  // '.inventory_item button' = button inside product card
  // '.first()' = click the very first one

  const cartCount = await page.locator('.shopping_cart_badge').innerText();
  // Read the number shown on cart icon
  // '.shopping_cart_badge' = the red number badge on cart

  expect(cartCount).toBe('1');
  // Verify cart shows exactly 1 item

  console.log(`Cart has ${cartCount} item!`);
});