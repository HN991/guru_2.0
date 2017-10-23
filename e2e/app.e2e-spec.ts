import { browser, element, by, protractor } from 'protractor';

describe('smart-book App', () => {

  let until = protractor.ExpectedConditions;

  beforeEach(() => {
  });

  beforeAll(() => {
    browser.waitForAngularEnabled(false);
  });

  

  // it('15 chapters should be loaded in left panel', () => {
  //   const chapters = element.all(by.css('button.btn-chapter')).count();
  //   expect(chapters).toEqual(15);
  // });

  // it('should open the chapter and show two sub units when click on chapter 1', () => {
  //   let chapter1 = element.all(by.css('.btn-chapter')).get(0);
  //   chapter1.click();
  //   browser.wait(until.presenceOf(element(by.css('.btn-unit'))), 5000, 'Element taking too long to appear in the DOM');
  //   const units = element.all(by.css('.btn-unit')).count();
  //   expect(units).toBe(2);
  //   expect(element(by.css('.data-name')).getText()).toBe('ජීවී ප‍ටක');
  // })
  
});
