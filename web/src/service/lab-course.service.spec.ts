import { TestBed } from '@angular/core/testing';

import { LabCourseService } from './lab-course.service';
import {HttpClientTestingModule} from '@angular/common/http/testing';

describe('LabCourseService', () => {
  let service: LabCourseService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule
      ]
    });
    service = TestBed.inject(LabCourseService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
