import { Page } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly productItems;

  constructor(page: Page) {
    this.page = page;
    this.productItems = page.locator('.inventory_item');
  }

  // Select product by index (nth product)
  async addProductByIndex(index: number) {
    const product = this.productItems.nth(index);
    await product.locator('button').click();
  }

  async removeProductByIndex(index: number) {
    const product = this.productItems.nth(index);
    await product.locator('button').click();
  }
  
}
