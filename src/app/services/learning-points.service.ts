import { Injectable, EventEmitter } from '@angular/core';
import { UserdbService } from './userdb.service';
import { LogginService } from './loggin.service';

@Injectable()
export class LearningPointsService {

  static EVENT_LESSON_VIEW    = 'lesson-view';
  static EVENT_ACTIVITY_VIEW  = 'activity-view';
  static EVENT_EXAM_VIEW      = 'exam-view';
  static EVENT_SHORTNOTE_VIEW = 'shortnote-view';
  static EVENT_TEXTBOOK_VIEW  = 'textbook-view';

  static EVENT_EXAM_COMPLETE = 'exam-complete';
  static EVENT_ADAPTIVE_QUESTION_ATTEMPT = 'adaptive-attempt';
  static TOTAL_POINTS = 0;

  public static events: EventEmitter <any> = new EventEmitter();

  constructor(private userdbService: UserdbService) {
    console.log('LearningPointsService');
    userdbService.loadedEvent.subscribe(r => {
      this.updatePoint();
    });
  }

  updatePoint() {
    this.userdbService.get('points')
    .then((doc: any) => {
      LearningPointsService.TOTAL_POINTS = doc.points;
      LearningPointsService.events.emit(LearningPointsService.TOTAL_POINTS);
    })
    .catch(error => {
      LearningPointsService.TOTAL_POINTS = 0;
      LearningPointsService.events.emit(0);
    });
  }

  public init() {

  }

  public addEvent(event, extra = false) {
    this.userdbService.safePut('points', function(doc) {
      if (!(doc.history instanceof Array)) {
        doc.history = Array<Object>();
      }
      doc.history.push(event);
      if (doc.history.length > 10) {
        doc.history.shift();
      }
      return doc;
    })
    .then(result => {
      console.log(result);
    })
    .catch(result => {
      console.log(result);
    });
  }

  public addPoints(event, extra = false) {
    let points = 0;
    switch (event) {
      case LearningPointsService.EVENT_LESSON_VIEW: points += 10;
        break;
      case LearningPointsService.EVENT_ACTIVITY_VIEW: points += 10;
        break;
      case LearningPointsService.EVENT_EXAM_VIEW: points += 10;
        break;
      case LearningPointsService.EVENT_SHORTNOTE_VIEW: points += 0;
        break;
      case LearningPointsService.EVENT_TEXTBOOK_VIEW: points += 0;
        break;
      case LearningPointsService.EVENT_EXAM_COMPLETE: points += (10 + 2 * Number(extra));
        break;
      case LearningPointsService.EVENT_ADAPTIVE_QUESTION_ATTEMPT:  points += 10 + (extra ? 10 : 0);
        break;
    }

    this.userdbService.safePut('points', function(doc) {
      if (doc.points == undefined) {
        doc.points = 0;
      }
      doc.points += points;
      LearningPointsService.TOTAL_POINTS = doc.points;
      /* if(!(doc.history instanceof Array)){
        doc.history = Array<Object>();
      }
      doc.history.push({
        time : new Date().getTime(),
        points : points,
        event : event
      });
      if(doc.history.length>10){
        doc.history.shift();
      } */
      return doc;
    })
    .then(result => {
      console.log(result);
    })
    .catch(result => {
      console.log(result);
    });
  }

  public getBestEvent(eventLock: Array<any> = []) {
    if (eventLock.length == 0) {
      eventLock = [
        LearningPointsService.EVENT_ACTIVITY_VIEW,
        LearningPointsService.EVENT_EXAM_VIEW,
        LearningPointsService.EVENT_LESSON_VIEW,
        LearningPointsService.EVENT_SHORTNOTE_VIEW,
        LearningPointsService.EVENT_TEXTBOOK_VIEW,
      ]
    }

    let events: any;
    return new Promise((resolve, reject) => {
      this.userdbService.get('points')
      .then((doc: any) => {
        if (doc != undefined && doc.history != undefined) {
          resolve(this.arrayMode(doc.history, eventLock));
        } else {
          resolve(LearningPointsService.EVENT_LESSON_VIEW);
        }
      })
      .catch(error => {
        resolve(LearningPointsService.EVENT_LESSON_VIEW);
      });
    });
  }

  private arrayMode(array: Array<any>, filter: Array<any>) {
    if (array.length == 0) { return filter[0]; }

    const modeMap = {};
    let maxEl;
    let maxCount = 1;
    for (let i = 0; i < array.length; i++) {
      const el = array[i];
      if (filter.indexOf(el) == -1) { continue; }
      if (modeMap[el] == undefined || modeMap[el] == null) {
          modeMap[el] = 1;
      } else {
          modeMap[el]++;
      }
      if (modeMap[el] > maxCount) {
          maxEl = el;
          maxCount = modeMap[el];
      }
    }
    if (maxEl == undefined) { return filter[0]; }
    return maxEl;
  }

}
