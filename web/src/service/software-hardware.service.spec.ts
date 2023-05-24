import { TestBed } from '@angular/core/testing';

import { SoftwareHardwareService } from './software-hardware.service';
import {HttpClientTestingModule} from '@angular/common/http/testing';

describe('SoftwareHardwareService', () => {
  let service: SoftwareHardwareService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule
      ]
    });
    service = TestBed.inject(SoftwareHardwareService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
