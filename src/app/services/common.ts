import { Injectable, EventEmitter } from '@angular/core';

export class Common {
  static events: EventEmitter<boolean> = new EventEmitter();
  public static activationEvent: EventEmitter<any> = new EventEmitter();

  public static arrayRealLength(array: Array<any>) {
    return array.filter(function(value) { return value !== undefined && value !== null }).length;
  }

  public static shuffleArray(ary) {
    return ary
    .map((a) => ({sort: Math.random(), value: a}))
    .sort((a, b) => a.sort > b.sort ? 1 : -1)
    .map((a) => a.value);
  }

  public static isFileExist(http, file) {
    return new Promise<any>((resolve, reject) => {
      http.get(file, {responseType: 'arraybuffer'}).toPromise().then(r => resolve(true)).catch(e => {
        console.log(e);
        reject(e);
      });
    });
  }

  public static getThumbnail(c_chapter, c_unit, c_lesson, page) {
    const src = page.data.url[0].src.replace('.mp4', '');
    const li = src.lastIndexOf('/');
    const img = src.substr(li + 1, src.length - li) + '.png';

    return 'assets/data/' + c_chapter + '/' + c_unit + '/' + c_lesson + '/' + img;
  }

  public getThumbnail(c_chapter, c_unit, c_lesson, page) {
    return Common.getThumbnail(c_chapter, c_unit, c_lesson, page);
  }

}
