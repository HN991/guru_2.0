import { TestBed, inject } from '@angular/core/testing';

import { AppDefaultsService } from './app-defaults.service';

describe('AppDefaultsService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [AppDefaultsService]
    });
  });

  it('should be created', inject([AppDefaultsService], (service: AppDefaultsService) => {
    expect(service).toBeTruthy();
  }));
});
