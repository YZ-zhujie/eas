import {ComponentFixture, TestBed} from '@angular/core/testing';

import {SoftwareHardwareAddComponent} from './software-hardware-add.component';
import {RouterTestingModule} from '@angular/router/testing';

describe('software-hardware -> SoftwareHardwareAddComponent', () => {
  let component: SoftwareHardwareAddComponent;
  let fixture: ComponentFixture<SoftwareHardwareAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SoftwareHardwareAddComponent],
      imports: [RouterTestingModule]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SoftwareHardwareAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
