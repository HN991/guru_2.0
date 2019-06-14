import { browser, by, element, protractor } from 'protractor';

export class LoginTestingPage {


    navigateTo() {
        browser.executeScript('window.sessionStorage.clear();');
        browser.executeScript('window.localStorage.clear();');
        return browser.get('/');
    }

    getUserImage() {
        const until = protractor.ExpectedConditions;
        browser.wait(until.presenceOf(element(by.css('button.btn-chapter'))), 5000, 'Element taking too long to appear in the DOM');
        return element(by.id('user-icon'));
    }

}
