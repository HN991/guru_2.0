import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ActivityEndComponent } from './activity-end.component';

describe('ActivityEndComponent', () => {
  let component: ActivityEndComponent;
  let fixture: ComponentFixture<ActivityEndComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ActivityEndComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ActivityEndComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
