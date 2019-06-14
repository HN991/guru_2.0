import { browser, element, by, protractor } from 'protractor';
const screenshots = require('protractor-take-screenshots-on-demand');

const mkdirp = require('mkdirp');
const fs = require('fs');
const path = require('path');

describe('smart-book App', () => {

  const until = protractor.ExpectedConditions;

  beforeEach(() => {
  });

  beforeAll(() => {
    browser.ignoreSynchronization = false;
    browser.waitForAngularEnabled(false);
    browser.executeScript('document.body.style.zoom=\'80%\';');
    browser.get('/');
    browser.wait(until.presenceOf(element(by.css('#uname'))), 35000, 'Element taking too long to appear in the DOM');
  });



  // it('should be able to login as guest', () => {
  //   const login = element.all(by.css('.bgc-blue-500.tc-blue-50.btn.mat-raised-button')).get(1);
  //   login.click();
  //   browser.wait(until.presenceOf(element(by.css('#app-intro'))), 45000, 'Login failed');
  //   const dsm = element.all(by.css('#app-intro .mat-raised-button')).get(0);
  //   dsm.click();
  // });

  // it('15 chapters should be loaded in left panel', () => {
  //   const chapters = element.all(by.css('.chapter-listing .btn-item')).count();
  //   expect(chapters).toEqual(15);
  // });

  it('dump chapter 1', async() => {

    for (let c = 0; c < 15; c++) {

      // const c = 0;
      browser.get('/');
      browser.wait(until.presenceOf(element(by.css('#uname'))), 35000, 'Element taking too long to appear in the DOM');

      const login = element.all(by.css('.bgc-blue-500.tc-blue-50.btn.mat-raised-button')).get(1);
      login.click();
      browser.wait(until.presenceOf(element(by.css('#app-intro'))), 45000, 'Login failed');

      const dsm = element.all(by.css('#app-intro .mat-raised-button')).get(0);
      dsm.click();

      browser.sleep(500);
      const chapter = element.all(by.css('.chapter-listing .btn-item')).get(c);
      chapter.click();
      browser.wait(until.presenceOf(element(by.css('.btn-chapter-exam'))), 5000, 'View taking too long to open');

      const exam = element.all(by.css('.btn-chapter-exam')).get(0);
      exam.click();

      browser.wait(until.visibilityOf(element(by.css('#actions #submit'))), 5000, 'View taking too long to open');
      const submit = element.all(by.css('#actions #submit')).get(0);

      const count = element.all(by.css('#totalq')).get(0);
      const tm = await count.getText();
      const xx = Number(tm);
      console.log('Found: ' + xx);
      for (let i = 1; i <= xx; i++) {
        console.log(`Generating Screenshot of: ${i}`);
        screenshots.takeScreenshot(`/Chapter_${c + 1}/${i}`);
        // const _ = await takeScreenshot(c,i);
        browser.sleep(40);
        browser.wait(until.visibilityOf(element(by.css('#actions #submit'))), 5000, 'View taking too long to open');
        submit.click();
      }
      browser.sleep(3000);
    }
  });

  function takeScreenshot(c, i) {
    return new Promise((resolve, reject) => {
      browser.takeScreenshot().then((png) => {
        const fname = `${i + 1}.png`;
        writeScreenShot(png, path.join(`/Users/prabath/Desktop/tmp/Chapter_${c + 1}`, fname));
        resolve(true);
      });
    });
  }

  function writeScreenShot(data, filename) {
    const stream = fs.createWriteStream(filename);
    stream.write(new Buffer(data, 'base64'));
    stream.end();
  }



});
