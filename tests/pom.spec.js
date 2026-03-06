const { test, expect } = require('@playwright/test');
const HomePage = require('../pages/homePage');
const SearchPage = require('../pages/searchPage');
const data = require('../fixtures/testData.json');

test.describe('POM example', () => {
  test('searches using POM and shows results', async ({ page }) => {
    const home = new HomePage(page);
    const search = new SearchPage(page);

    await home.goto('https://www.google.com');
    await home.search(data.searchKeywords[0]);

    const first = await search.firstResultText();
    expect(first).not.toBeNull();
  });
});
