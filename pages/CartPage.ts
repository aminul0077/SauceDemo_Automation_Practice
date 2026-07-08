import { expect, Page } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartItems;
  readonly cartIcon;

  constructor(page: Page) {
    this.page = page;
    this.cartItems = page.locator('.cart_item');
    this.cartIcon = page.locator('.shopping_cart_link');
  }

  async getCartItemsCount() {
    return await this.cartItems.count();
  }
  
  async removeProductByIndex(index: number) {
    const product = this.cartItems.nth(index);
    await product.locator('button').click();
  }

  async goToCart() {
    await this.cartIcon.click();
  }
}
