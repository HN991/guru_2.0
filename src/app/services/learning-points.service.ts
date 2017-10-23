import { Injectable } from '@angular/core';
import { UserdbService } from './userdb.service';

@Injectable()
export class LearningPointsService {

  static EVENT_LESSON_VIEW = 'lesson-view';
  static EVENT_ACTIVITY_VIEW = 'activity-view';
  static EVENT_EXAM_COMPLETE = 'exam-complete';
  static EVENT_ADAPTIVE_QUESTION_ATTEMPT = 'adaptive-attempt';
  static TOTAL_POINTS = 0;

  constructor(private userdbService: UserdbService) { 
    this.userdbService.get('points')
    .then((doc: any) => {
      LearningPointsService.TOTAL_POINTS = doc.points;
    })
    .catch(error => {
      LearningPointsService.TOTAL_POINTS = 0;
    })
  }

  public init(){

  }
  
  public addPoints(event, extra = false){
    let points = 0;
    switch (event) {
      case LearningPointsService.EVENT_LESSON_VIEW: points += 10;
        break;
      case LearningPointsService.EVENT_ACTIVITY_VIEW: points += 10;
        break;
      case LearningPointsService.EVENT_EXAM_COMPLETE: points += (10 + 2 * Number(extra));
        break;
      case LearningPointsService.EVENT_ADAPTIVE_QUESTION_ATTEMPT:  points += 10 + (extra ? 10 : 0);
        break;
    }

    this.userdbService.safePut('points', function(doc){
      if(doc.points == undefined){
        doc.points = 0;
      }
      doc.points += points;
      LearningPointsService.TOTAL_POINTS = doc.points;
      // if(!(doc.history instanceof Array)){
      //   doc.history = Array<Object>();
      // }
      // doc.history.push({
      //   time : new Date().getTime(),
      //   points : points,
      //   event : event
      // });
      // if(doc.history.length>100){
      //   doc.history.shift();
      // }
      return doc;
    })
    .then(result => {
      console.log(result);
    })
    .catch(result => {
      console.log(result);
    });
  }

}
