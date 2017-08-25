import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { YesNoType2Component } from './yes-no-type2.component';

describe('YesNoType2Component', () => {
  let component: YesNoType2Component;
  let fixture: ComponentFixture<YesNoType2Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ YesNoType2Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(YesNoType2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
