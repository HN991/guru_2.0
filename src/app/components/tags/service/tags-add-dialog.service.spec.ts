import { TestBed, inject } from '@angular/core/testing';

import { TagsAddDialogService } from './tags-add-dialog.service';

describe('TagsAddDialogService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [TagsAddDialogService]
    });
  });

  it('should be created', inject([TagsAddDialogService], (service: TagsAddDialogService) => {
    expect(service).toBeTruthy();
  }));
});
