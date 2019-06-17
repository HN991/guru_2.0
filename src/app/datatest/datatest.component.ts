import { Component, OnInit, AfterViewInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-datatest',
  templateUrl: './datatest.component.html',
  styleUrls: ['./datatest.component.scss']
})
export class DatatestComponent implements OnInit {
  chapters;
  urls_array;

  i = 0;

  constructor(private http: HttpClient) { }

  ngOnInit() {
  }

  ngAfterViewInit() {
    this.urls_array = [];
    for (let i = 1; i <= 15; i++) {
      this.http.get('assets/chapter_' + i + '.json?' + Date.now())
      .toPromise()
      .then((result: any) => {
        const units = result.json().units;
        units.forEach(unit => {
          unit.lessons.forEach(lesson => {
            lesson.content.forEach(c => {
              if (c.type == 'video') {
                const url = 'assets/data/' + i + '/' + unit.id + '/' + lesson.id + '/' + c.data.url[0].src;
                this.urls_array.push(url);
              } else
              if (c.type == 'activity') {
                const url = 'assets/data/' + i + '/' + unit.id + '/' + lesson.id + '/' + c.data.url;
                this.urls_array.push(url);
              }
            });
          });
        });

        this.i = 0;
        this.start();
      }).catch(e => {
        this.trace('Error loading assets/chapter_' + i + '.json');
      });
    }
  }

  start() {
      this.next();
  }
  next() {
      if (this.i == this.urls_array.length) { return; }
      this.thread(this.urls_array[this.i]);
      this.i++;
  }

  thread(url) {
    this.http.get(`${url}?${Date.now()}`)
    .toPromise()
    .then((result: any) => {
      this.trace('<span style=\'color: green;\'>File Exists [' + url + ']</span>');
      this.next();
    })
    .catch(e => {
      this.trace('<span style=\'color: red;\'>File Not Exists [' + url + ']</span>');
      this.next();
    });
  }

  trace(str) {
    const output: any = <HTMLDivElement>document.getElementById('output');
    console.log(str);
    output.innerHTML += str + '<br>';
  }
}
