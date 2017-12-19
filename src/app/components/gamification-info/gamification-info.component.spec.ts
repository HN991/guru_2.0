import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { GamificationInfoComponent } from './gamification-info.component';

describe('GamificationInfoComponent', () => {
  let component: GamificationInfoComponent;
  let fixture: ComponentFixture<GamificationInfoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ GamificationInfoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GamificationInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
