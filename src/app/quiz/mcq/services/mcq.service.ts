
import {map} from 'rxjs/operators';
import {Injectable} from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import {Http, Response} from '@angular/http';
import {Headers, RequestOptions} from '@angular/http';
import {Observable} from 'rxjs';

@Injectable()
export class MCQService {
	constructor(private _http: Http, private sanitizer: DomSanitizer) {	}
	getXmlData(url) {
		return this._http.get(url).pipe(map(res => res.text()));
	}
  convertXmlToJson(xml_string) {
    try {
      const result_array = [];

      const xmlparser = new DOMParser();
      const xmlDoc = xmlparser.parseFromString(xml_string, 'text/xml');
      const questions = xmlDoc.getElementsByTagName('question');

      for (let i = 0; i < questions.length; i++) {
        const obj = {};
        const question = questions[i];

        // title
        obj['title'] = this.sanitizer.bypassSecurityTrustHtml(question.querySelector('title').innerHTML); // question.getElementsByTagName("title")[0].childNodes[0].nodeValue;
        // options
        obj['options'] = [];
        const options =  question.getElementsByTagName('option');
        for (let j = 0; j < options.length; j++) {
          obj['options'].push(options[j].childNodes[0].nodeValue);
        }

        // multi answers
        obj['hasMultiAnswers'] =
          question.getElementsByTagName('multipleanswers')[0].childNodes[0].nodeValue == 'yes' ?
          true : false;

        // answers
        obj['answers'] = [];
        const answers =  question.getElementsByTagName('answer');
        for (let j = 0; j < answers.length; j++) {
          obj['answers'].push(parseInt(answers[j].childNodes[0].nodeValue) - 1);
        }

        // explanation
        obj['explanation'] = this.sanitizer.bypassSecurityTrustHtml(question.querySelector('explanation').innerHTML); // question.getElementsByTagName("explanation")[0].childNodes[0].nodeValue;

        // default properties
        obj['isAnswered'] = false;
        obj['userAnswer'] = [];

        result_array.push(obj);
      }
      // console.log(result_array);
      return result_array;

    } catch (e) {
      console.log(e);
      return [];
    }

  }

  getXmlSettings(xml_string) {
    try {
      const result_array = {};

      const xmlparser = new DOMParser();
      const xmlDoc = xmlparser.parseFromString(xml_string, 'text/xml');
      const settings = xmlDoc.getElementsByTagName('settings')[0].children;

      for (let i = 0; i < settings.length; i++) {
        const obj = {};
        const setting = settings[i];
        result_array[setting.nodeName] = setting.innerHTML;
      }
      return result_array;
    } catch (e) {
      console.log(e);
      return [];
    }

  }
}
