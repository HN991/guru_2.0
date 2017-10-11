import { TestBed, inject } from '@angular/core/testing';

import { OverlayNotpadService } from './overlay-notpad.service';

describe('OverlayNotpadService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [OverlayNotpadService]
    });
  });

  it('should be created', inject([OverlayNotpadService], (service: OverlayNotpadService) => {
    expect(service).toBeTruthy();
  }));
});
