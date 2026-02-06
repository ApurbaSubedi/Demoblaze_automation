import { test, expect } from '@playwright/test';

test.describe('Demoblaze Automation Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.demoblaze.com');
    const username = 'ravirav';
    const password = 'ravirav';

    // Login with created user
    await page.click('#login2');
    await page.fill('#loginusername', username);
    await page.fill('#loginpassword', password);
    await page.getByRole('button', { name: 'Log in' }).click();
    
    // Verify login success
    await page.waitForSelector('#nameofuser');
    expect(await page.textContent('#nameofuser')).toContain(username);
    
    console.log(` 2. Successfully logged in as: ${username}`);

  });

  
  test('Add Mobile to Cart and Place Order', async ({ page }) => {
async function addProductToCart(productName:string) {
  // Click product link
    await page.getByRole('link', { name: productName }).click();
    console.log(` 3. Clicked on ${productName}`);

  // Wait for product page to load
    await page.waitForSelector('.name');

  // Prepare to handle alert dialog
    const dialogPromise = page.waitForEvent('dialog');

  // Click Add to cart
    await page.getByRole('link', { name: 'Add to cart' }).click();

  // Validate and accept alert
    const dialog = await dialogPromise;
    expect(dialog.message()).toBe('Product added.');
    console.log(` 4. ${productName} added to cart`);
    await dialog.accept();

  // Navigate back to home page
    //await page.click('a.nav-link:has-text("Home")');
    await page.getByRole('link', { name: "Home" }).click();

    console.log(' 5. Navigated to home page');
}

    await addProductToCart('Samsung galaxy s6');
    await addProductToCart('Nokia lumia 1520');
    await addProductToCart('Sony xperia z5');

    // Navigate to Cart
    await page.click('#cartur');
    await page.waitForSelector('.success');
    console.log(' 5. Navigated to cart page');

    // Delete an item
    async function removeProductFromCart( productName: string) {
  // Find the table row containing the product name
    const productRow = page.getByRole('row').filter({ hasText: productName });
    
  // Click the delete link in that row
    await productRow.getByRole('link', { name: 'Delete' }).click();
    console.log(` Deleted ${productName} from cart`);
    
  // Wait for the row to be removed from DOM
    await page.waitForTimeout(500);
    
}
    await removeProductFromCart('Samsung galaxy s6');
    await removeProductFromCart('Nokia lumia 1520');
    
    // Click Place Order button
    // await page.click('button:has-text("Place Order")');
    await page.getByRole('button', { name: 'Place Order' }).click();
    console.log(' 6. Opened Place Order modal');

    // Fill out the order form
    await page.fill('#name', 'Apurba');
    await page.fill('#country', 'Nepal');
    await page.fill('#city', 'Kathmandu');
    await page.fill('#card', '12345');
    await page.fill('#month', '02');
    await page.fill('#year', '2026');
    console.log(' 7. Filled order details');

    // Click Purchase button
    // await page.click('button:has-text("Purchase")');
    await page.getByRole('button', { name: 'Purchase' }).click();
    
    // Wait for success confirmation modal
    await page.waitForSelector('.sweet-alert');
    console.log(' 8. Order placed successfully');

    // Verify success message
    const successMessage = await page.textContent('.sweet-alert h2');
    expect(successMessage).toContain('Thank you for your purchase!');
    console.log(' 9. Verified success message');

    // Get order details
    const orderDetails = await page.textContent('.sweet-alert .lead.text-muted');
    console.log('Order Details:', orderDetails);

    // Close confirmation modal
    await page.waitForSelector('.sweet-alert button.confirm');
    await page.click('.sweet-alert button.confirm');
    console.log(' 10. Closed confirmation modal');
    });
});