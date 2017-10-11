import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { OverlayNotepadComponent } from './overlay-notepad.component';

describe('OverlayNotepadComponent', () => {
  let component: OverlayNotepadComponent;
  let fixture: ComponentFixture<OverlayNotepadComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ OverlayNotepadComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(OverlayNotepadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
