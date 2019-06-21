import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AllLessonsDialogComponent } from './all-lessons-dialog.component';

describe('AllLessonsDialogComponent', () => {
  let component: AllLessonsDialogComponent;
  let fixture: ComponentFixture<AllLessonsDialogComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AllLessonsDialogComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AllLessonsDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
