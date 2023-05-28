import { TestBed } from '@angular/core/testing';

import { ScheduleLessonsService } from './schedule-lessons.service';
import {HttpClientTestingModule} from '@angular/common/http/testing';

describe('ScheduleLessonsService', () => {
  let service: ScheduleLessonsService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule
      ]
    });
    service = TestBed.inject(ScheduleLessonsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
