import { TestBed } from '@angular/core/testing';

import { GradeService } from './grade.service';
import {HttpClientTestingModule} from '@angular/common/http/testing';
describe('GradeService', () => {
  let service: GradeService;
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule
      ]
    });
    service = TestBed.inject(GradeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
