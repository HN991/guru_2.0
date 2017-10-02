import { Injectable } from '@angular/core';
//import  '~/machine_learning/lib/machine_learning.js';
//import 'machine_learning';

import {AppDefaultsService, AppServerDefaultsService} from './app-defaults.service';

declare var ml;

@Injectable()
export class AdaptiveLearningService {

    static adaptive_k:number = 1;
    static adaptive_w1:number = 1;
    static adaptive_w2:number = 1;
    static adaptive_w3:number = 1;
    static adaptive_w4:number = 1;
    static adaptive_w5:number = 1;
    constructor() {
        AppServerDefaultsService.getSettings().then(r=> {
            AdaptiveLearningService.adaptive_k = r.adaptive_k != undefined ? r.adaptive_k : 1 
            AdaptiveLearningService.adaptive_w1 = r.adaptive_w1 != undefined ? r.adaptive_w1 : 1 
            AdaptiveLearningService.adaptive_w2 = r.adaptive_w2 != undefined ? r.adaptive_w2 : 1 
            AdaptiveLearningService.adaptive_w3 = r.adaptive_w3 != undefined ? r.adaptive_w3 : 1 
            AdaptiveLearningService.adaptive_w4 = r.adaptive_w4 != undefined ? r.adaptive_w4 : 1 
            AdaptiveLearningService.adaptive_w5 = r.adaptive_w5 != undefined ? r.adaptive_w5 : 1 
        }).catch(r=>
            AdaptiveLearningService.adaptive_k = 1
        );
    }

    static calculateX2(data){
        // days, complexity, isCorrect

        let count = data.length;
        if(count>25) count = 25;
        
        let total = 0, weights= 0;
        
        for(let i=0 ; i<count; i++){
            let w = data[i][1] / data[i][0];
            weights += w;
            total += (w * data[i][2]);
        }
        
        // Returning X2
        return total / weights;
    }

    static calculateWeight(T, C){
        return C/AdaptiveLearningService.adaptive_k*T;
    }

    test(){
        //var ml = require('machine_learning');
        let x = [[1, 1, 1, 0, 0, 0],
                [1, 0, 1, 0, 0, 0],
                [1, 1, 1, 0, 0, 0],
                [0, 0, 1, 1, 1, 0],
                [0, 0, 1, 1, 0, 0],
                [0, 0, 1, 1, 1, 0]];
        const y = [[1, 0],
                [1, 0],
                [1, 0],
                [0, 1],
                [0, 1],
                [0, 1]];

        const classifier = new ml.LogisticRegression({
            'input' : x,
            'label' : y,
            'n_in' : 6,
            'n_out' : 2
        });

        classifier.set('log level', 1);

        const training_epochs = 800, lr = 0.01;

        classifier.train({
            'lr' : lr,
            'epochs' : training_epochs
        });

        x = [[1, 1, 0, 0, 0, 0],
            [0, 0, 0, 1, 1, 0],
            [1, 1, 1, 1, 1, 0]];

        console.log('Result : ', classifier.predict(x));
    }

}
