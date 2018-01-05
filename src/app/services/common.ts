import { Injectable, EventEmitter } from '@angular/core';

export class Common{
  static events:EventEmitter<boolean> = new EventEmitter();

  public static arrayRealLength(array:Array<any>){
    return array.filter(function(value) { return value !== undefined && value !== null }).length;
  }

  public static shuffleArray(ary){
    return ary
    .map((a) => ({sort: Math.random(), value: a}))
    .sort((a, b) => a.sort > b.sort ? 1 : -1)
    .map((a) => a.value);
  }

  public static isFileExist(http, file){
    return new Promise<any>((resolve, reject)=>{
      http.get(file).toPromise().then(r=>resolve(true)).catch(e=> {
        console.log(e);
        reject(e);
      });
    });
  }

}