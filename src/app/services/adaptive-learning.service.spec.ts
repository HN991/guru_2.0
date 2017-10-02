import { TestBed, inject } from '@angular/core/testing';

import { AppServerDefaultsService } from './app-defaults.service';
import { AdaptiveLearningService } from './adaptive-learning.service';

describe('AdaptiveLearningService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [AdaptiveLearningService, AppServerDefaultsService]
    });
  });

  it('should be created', inject([AdaptiveLearningService], (service: AdaptiveLearningService) => {
    expect(service).toBeTruthy();
  }));
});
