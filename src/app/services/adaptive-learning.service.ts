import { Injectable } from '@angular/core';
//import  '~/machine_learning/lib/machine_learning.js';
//import 'machine_learning';

import {AppDefaultsService} from './app-defaults.service';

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
            // let r = AppDefaultsService.RemoteSettings;
            // AdaptiveLearningService.adaptive_k = r.adaptive_k != undefined ? r.adaptive_k : 1 
            // AdaptiveLearningService.adaptive_w1 = r.adaptive_w1 != undefined ? r.adaptive_w1 : 1 
            // AdaptiveLearningService.adaptive_w2 = r.adaptive_w2 != undefined ? r.adaptive_w2 : 1 
            // AdaptiveLearningService.adaptive_w3 = r.adaptive_w3 != undefined ? r.adaptive_w3 : 1 
            // AdaptiveLearningService.adaptive_w4 = r.adaptive_w4 != undefined ? r.adaptive_w4 : 1 
            // AdaptiveLearningService.adaptive_w5 = r.adaptive_w5 != undefined ? r.adaptive_w5 : 1 
    }

    static MaxLimit = 25

    /* Calculate knowledge
       ---------------------

       This method is use to calculate knowledge value of a student usin algorythm

       @data - Array
            [   X1 - Strake, 
                X2, X3, X4, X5 ]

        X1: Streak
        X2: 
        X3: ln(attempted)
        X4: ln(correct)
        X5: Correct Percentage
        X6: Moving Average 3
        X7: Moving Average 5
        X8: missed

    */
    // tslint:disable-next-line:member-ordering
    static calculateKnowledge(data){
        console.log(`Calc Knowledge [${JSON.stringify(data)}]`);
        let W1 = 2.4543, 
            W2 = 0, 
            W3 = -0.00296456, 
            W4 = 0.484795, 
            W5 = 1.4411, 
            W6 = -0.051581, 
            W7 = 1.28458,
            W8 = -0.31867;

        const intercept = -0.872868;

        let X1 = 0, X2 = 0, X3 = 0, X4 = 0, X5 = 0, X6 = 0, X7 = 0, X8 = 0;
        let X2Data = [];
        let Z = 0;
        let corrects = 0;
        data[1].forEach(e => {
          corrects += e[2];
        });
        X1 = data[0];
        X2 = this.calculateX2(data[1]);
        X3 = Math.log(data[1].length);
        X4 = Math.log(corrects);
        X5 = (corrects / data[1].length);
        X6 = this.moving_average(data[1], 3, 0.5);
        X7 = this.moving_average(data[1], 5, 0.5);
        X8 = data[1].length - corrects;
        Z = (W1 * X1 + W2 * X2 + W3 * X3 + W4 * X4 + W5 * X5 + W6 * X6 + W7 * X7 + W8 * X8) + intercept;

        let k = Math.round((1/ (1 + Math.pow(Math.E, -Z) )) * 100);
        console.log(`Knowledge = ${k}`);
        return k;
    }

    // tslint:disable-next-line:member-ordering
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

    // tslint:disable-next-line:member-ordering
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

    // tslint:disable-next-line:member-ordering
    static moving_average(data, x, ewma){
        const MaxLimit = 25;
        const count = data.length;
        let start = 0;
        if (count > MaxLimit) {
            start = count - MaxLimit;
        }
        const w = 2 / (x + 1);
        for (let i = start; i < count; i++) {
            ewma = (w * data[i][2]) + ( 1 - w ) * ewma;
        }
        return ewma;
    }

     // tslint:disable-next-line:member-ordering
     static calculateWeight(T, C){
        return C/AdaptiveLearningService.adaptive_k*T;
    }
}
