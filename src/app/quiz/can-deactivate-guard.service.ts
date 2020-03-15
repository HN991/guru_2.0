import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AlertService } from '../services/alert/alert.service';
import { QuizComponent } from './quiz.component';
import { MessageService } from '../services/message.service';
import { PageService } from '../services/page.service';
import { RouterModule, CanDeactivate, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';

@Injectable()
export class DeactivateGuardService implements CanDeactivate<QuizComponent> {
    constructor(public messageService: MessageService, 
    private alertService: AlertService,
    private pageService: PageService) {};

    canDeactivate(): Observable<boolean>|Promise<boolean>|boolean {
        return new Promise((resolve, reject) => {
            if ('QUIZ_INPROGRESS' === this.pageService.getState()) {
                this.alertService.alert(this.messageService.get('quit'), this.messageService.get('leave_knowledge_test'),
                [this.alertService.BTN_CONFIRM, this.alertService.BTN_NOTCONFIRM])
                .then(ret => {
                    resolve(ret == this.alertService.BTN_CONFIRM);
                });
            } else { resolve(true); }
        });
    }
}
