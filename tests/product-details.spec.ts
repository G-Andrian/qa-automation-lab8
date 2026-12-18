import { test, expect } from './fixtures';

test('дані на сторінці деталей товару відповідають картці в каталозі', async ({
  inventoryPage,
  productDetailsPage,
}) => {
  const card = inventoryPage.product('Sauce Labs Backpack');

  const cardName = await card.name.innerText();
  const cardDescription = await card.description.innerText();
  const cardPrice = await card.price.innerText();

  await card.openDetails();

  await expect(productDetailsPage.details.name).toHaveText(cardName);
  await expect(productDetailsPage.details.description).toHaveText(cardDescription);
  await expect(productDetailsPage.details.price).toHaveText(cardPrice);
  await expect(productDetailsPage.details.actionButton).toHaveText('Add to cart');
});

test('додавання та видалення товару зі сторінки деталей оновлює лічильник кошика', async ({
  inventoryPage,
  productDetailsPage,
}) => {
  await inventoryPage.product('Sauce Labs Bike Light').openDetails();

  await productDetailsPage.details.addToCart();
  await expect(productDetailsPage.details.actionButton).toHaveText('Remove');
  await expect(productDetailsPage.header.cartBadge).toHaveText('1');

  await productDetailsPage.details.remove();
  await expect(productDetailsPage.details.actionButton).toHaveText('Add to cart');
  await expect(productDetailsPage.header.cartBadge).toBeHidden();
});