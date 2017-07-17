import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AcceloComponent } from './accelo.component';

describe('AcceloComponent', () => {
  let component: AcceloComponent;
  let fixture: ComponentFixture<AcceloComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AcceloComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AcceloComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
