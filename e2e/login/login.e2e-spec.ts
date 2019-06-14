

import { LoginTestingPage } from './login.po';
import { browser, by, element, protractor } from 'protractor';

describe('smart-book App', () => {

    const page: LoginTestingPage = new LoginTestingPage();

    beforeAll(() => {
        browser.waitForAngularEnabled(false);
      });

  it('should be able to login with username, password', () => {
        browser.get('/');
        const usernameInput = element(by.id('uname'));
        const passwordInput = element(by.id('password'));
        const btnLogin = element(by.id('btnLogin'));
        usernameInput.sendKeys('dryize');
        passwordInput.sendKeys('123456');
        btnLogin.click();
        expect(page.getUserImage().isDisplayed());
    });

});
