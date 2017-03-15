import { SmartBookPage } from './app.po';

describe('smart-book App', () => {
  let page: SmartBookPage;

  beforeEach(() => {
    page = new SmartBookPage();
  });

  it('should display message saying app works', () => {
    page.navigateTo();
    expect(page.getParagraphText()).toEqual('app works!');
  });
});
