import { type Locator } from '@playwright/test';

export class ProductDetails {
  readonly name: Locator;
  readonly description: Locator;
  readonly price: Locator;
  readonly actionButton: Locator;
  private readonly addButton: Locator;
  private readonly removeButton: Locator;

  constructor(readonly root: Locator) {
    this.name = root.locator('.inventory_details_name');
    this.description = root.locator('.inventory_details_desc');
    this.price = root.locator('.inventory_details_price');
    this.addButton = root.getByRole('button', { name: 'Add to cart' });
    this.removeButton = root.getByRole('button', { name: 'Remove' });
    this.actionButton = root.locator('button.btn_inventory');
  }

  async addToCart(): Promise<void> {
    await this.addButton.click();
  }

  async remove(): Promise<void> {
    await this.removeButton.click();
  }
}