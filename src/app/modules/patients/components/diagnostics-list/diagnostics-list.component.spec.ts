import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DiagnosticsListComponent } from './diagnostics-list.component';

describe('DiagnosticsListComponent', () => {
  let component: DiagnosticsListComponent;
  let fixture: ComponentFixture<DiagnosticsListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DiagnosticsListComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DiagnosticsListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
