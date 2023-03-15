import {ComponentFixture, TestBed} from '@angular/core/testing';

import {SoftwareHardwareIndexComponent} from './software-hardware-index.component';

describe('software-hardware -> SoftwareHardwareIndexComponent', () => {
  let component: SoftwareHardwareIndexComponent;
  let fixture: ComponentFixture<SoftwareHardwareIndexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SoftwareHardwareIndexComponent]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SoftwareHardwareIndexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
