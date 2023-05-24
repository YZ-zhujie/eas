import { TestBed } from '@angular/core/testing';

import { CollegeService } from './college.service';
import {HttpClientTestingModule} from '@angular/common/http/testing';

describe('CollegeService', () => {
  let service: CollegeService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule
      ]
    });
    service = TestBed.inject(CollegeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
