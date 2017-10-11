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

    static MaxLimit = 25

    /* Calculate knowladge
       ---------------------

       This method is use to calculate knowlage value of a student usin algorythm

       @data - Array
            [   X1 - Strake, 
                X2, X3, X4, X5 ]

    */
    static calculateKnowladge(data){
        let W1 = 10, W2 = 0, W3 = 10, W4 = 10, W5 = 0, W6 = 50, W7 = 5;
        let X1 = 0, X2 = 0, X3 = 0, X4 = 0, X5 = 0, X6 = 0, X7 = 0;
        let X2Data = [];
        let Z = 0;
        let intercept = -2;
    
        let corrects = 0;
        data[1].forEach(e => {
          corrects += e[2]
        });
        
        X1 = data[0];
        X2 = this.calculateX2(data[1]);
        X3 = Math.log(data[1].length);
        X4 = Math.log(corrects);
        X5 = Math.ceil(corrects * 100 / data[1].length);
        //X6 = this.calculateX6(data[1]);
        X6 = this.moving_average(data[1], 3, 0.5);
        X7 = this.moving_average(data[1], 10, 0.5);
        
        Z = (W1*X1 + W2*X2 + W3*X3 + W4*X4 + W5*X5 + W6*X6 + W7*X7) + intercept;
        
        return (1/ (1 + Math.pow(Math.E, -Z) )) * 100;
    }
    
    static calculateX2(data){
        // days, complexity, isCorrect
    
        let count = data.length;
        if(count>this.MaxLimit) count = this.MaxLimit;
        
        let total = 0, weights= 0;
        
        for(let i=0 ; i<count; i++){
            let w = data[i][1] / data[i][0];
            weights += w;
            total += (w * data[i][2]);
        }
    
        return total / weights;
    }

    static calculateX6(data){
        let count = data.length;
        let start = 0;
        if(count>this.MaxLimit) start = count - this.MaxLimit;
        
        let ewma = 0.5;
        let w = 2/ (count - start +1);
        for(let i=start; i<count; i++){
            ewma = (w * data[i][2]) + (1-w)*ewma;
        }
    
        return ewma;
    }

    static moving_average(data, x, ewma){
        let MaxLimit = 25;
     
        let count = data.length;
        let start = 0;
        if(count>MaxLimit) start = count - MaxLimit;
     
        let w = 2/ (x +1);
     
        for(let i=start; i < count; i++){
            ewma = (w * data[i][2]) + (1-w)*ewma;
        }
     
        return ewma;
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
