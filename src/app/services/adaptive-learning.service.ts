import { Injectable } from '@angular/core';
//import  '~/machine_learning/lib/machine_learning.js';
//import 'machine_learning';

declare var ml;

@Injectable()
export class AdaptiveLearningService {

  constructor() { }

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
