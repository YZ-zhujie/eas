import { TestBed } from '@angular/core/testing';

import { SemesterService } from './semester.service';
import {HttpClientTestingModule} from '@angular/common/http/testing';

describe('SemesterService', () => {
  let service: SemesterService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule
      ]
    });
    service = TestBed.inject(SemesterService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
