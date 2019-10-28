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

  public addEvent(event, extra = false) {
    let history:any;
    /* this.userdbService.get('event', 'POINTS').then(ev=>{
      history = ev;
      if (history.length >= 10) {
        history.shift();
      }
    }).catch(()=>{
      history = Array<Object>();
    }).finally(()=>{
      this.userdbService.put('event', history, 'POINTS');
    }); */
  }

  public addPoints(event, extra = false) {
    let points:number = 0;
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

    let totPoints
    this.userdbService.get('points', 'POINTS').then(_points => {
      totPoints = Number(_points) + points;
    }).catch(()=>{
      totPoints = 0;
    }).finally(()=>{
      LearningPointsService.TOTAL_POINTS = totPoints;
      this.userdbService.put('points', totPoints, 'POINTS');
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
