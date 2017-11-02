import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/Observable';
import { AlertService } from '../services/alert/alert.service';
import { QuizComponent } from './quiz.component';
import { MessageService } from '../services/message.service';
import { RouterModule, CanDeactivate, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';

@Injectable()
export class DeactivateGuardService implements CanDeactivate<QuizComponent> {
    constructor(private messageService: MessageService){};

    canDeactivate(): Observable<boolean>|Promise<boolean>|boolean {
        return new Promise((resolve, reject)=> {
            AlertService.alert(this.messageService.get('quit'), this.messageService.get('leave_knowledge_test'),
            [AlertService.BTN_CONFIRM, AlertService.BTN_NOTCONFIRM])
            .then(ret=>{
                resolve(ret == AlertService.BTN_CONFIRM);
            });
        });
    }
}