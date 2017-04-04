import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { LessoninfoComponent } from './lessoninfo.component';

describe('LessoninfoComponent', () => {
  let component: LessoninfoComponent;
  let fixture: ComponentFixture<LessoninfoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ LessoninfoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LessoninfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
