import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { StudenttextbookComponent } from './studenttextbook.component';

describe('StudenttextbookComponent', () => {
  let component: StudenttextbookComponent;
  let fixture: ComponentFixture<StudenttextbookComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ StudenttextbookComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(StudenttextbookComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
