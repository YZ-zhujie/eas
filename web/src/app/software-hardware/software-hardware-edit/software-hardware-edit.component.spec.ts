import {ComponentFixture, TestBed} from '@angular/core/testing';

import {SoftwareHardwareEditComponent} from './software-hardware-edit.component';
import {RouterTestingModule} from '@angular/router/testing';

describe('software-hardware -> SoftwareHardwareEditComponent', () => {
  let component: SoftwareHardwareEditComponent;
  let fixture: ComponentFixture<SoftwareHardwareEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SoftwareHardwareEditComponent],
      imports: [RouterTestingModule]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SoftwareHardwareEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
