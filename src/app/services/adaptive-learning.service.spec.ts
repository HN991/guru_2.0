import { TestBed, inject } from '@angular/core/testing';

import { AdaptiveLearningService } from './adaptive-learning.service';

describe('AdaptiveLearningService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [AdaptiveLearningService]
    });
  });

  it('should be created', inject([AdaptiveLearningService], (service: AdaptiveLearningService) => {
    expect(service).toBeTruthy();
  }));
});
