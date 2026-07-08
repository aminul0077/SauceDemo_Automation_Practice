import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginLogOutPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { credentials } from '../utils/testUtils';

test('Add first 4 products to cart by index and removed from cart', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);
  const numberOfProducts = 4;  // Define how many products you want to add


  await loginPage.goto();
  await loginPage.login(credentials.username, credentials.password);

  // Products add first N products to cart
  for (let i = 0; i < numberOfProducts; i++) {
    await productsPage.addProductByIndex(i);
  }

  // Go to cart
  await cartPage.goToCart();

  // Verify cart items count
  const count = await cartPage.getCartItemsCount();
  expect(count).toBe(numberOfProducts);


  // Remove products from cart
  for (let j = count-1; j >= 0; j--) {
    await cartPage.removeProductByIndex(j);
}

  // Logout after test
  await loginPage.logout();
});