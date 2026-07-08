import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginLogOutPage';
import { ProductsPage } from '../pages/ProductsPage';
import { credentials } from '../utils/testUtils';

test('Add and Remove first 4 products to cart by index', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);
  const numberOfProducts = 4;  // Define how many products you want to add


  await loginPage.goto();
  await loginPage.login(credentials.username, credentials.password);

  // products Add first N products to cart
  for (let i = 0; i < numberOfProducts; i++) {
    await productsPage.addProductByIndex(i);
  }
  await productsPage.page.waitForTimeout(1500);

  // Remove products
  for (let i = 0; i < numberOfProducts; i++) {
    await productsPage.removeProductByIndex(i);
  }

  // Logout after test
  await loginPage.logout();
});