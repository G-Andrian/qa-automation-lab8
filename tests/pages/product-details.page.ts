import { type Page, type Locator } from '@playwright/test';
import { Header } from '../components/header.component';
import { ProductDetails } from '../components/product-details.component';

export class ProductDetailsPage {
  readonly header: Header;
  readonly details: ProductDetails;
  private readonly backToProductsButton: Locator;

  constructor(private readonly page: Page) {
    this.header = new Header(page.locator('.primary_header'));
    this.details = new ProductDetails(page.locator('.inventory_details_container'));
    this.backToProductsButton = page.locator('[data-test="back-to-products"]');
  }

  async backToProducts(): Promise<void> {
    await this.backToProductsButton.click();
  }
}