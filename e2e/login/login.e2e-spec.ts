

import { LoginTestingPage } from './login.po';
import { browser, by, element, protractor } from 'protractor';

describe('smart-book App', () => {

    let page: LoginTestingPage = new LoginTestingPage();
  
    beforeAll(() => {
        browser.waitForAngularEnabled(false);
      });

  it('should be able to login with username, password',() => {
        browser.get('/');
        let usernameInput = element(by.id('uname'));
        let passwordInput = element(by.id('password'));
        let btnLogin = element(by.id('btnLogin'));
        usernameInput.sendKeys('dryize');
        passwordInput.sendKeys('123456');
        btnLogin.click();
        expect(page.getUserImage().isDisplayed());
    });

});
