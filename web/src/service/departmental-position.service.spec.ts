import { TestBed } from '@angular/core/testing';

import { DepartmentalPositionService } from './departmental-position.service';
import {HttpClientTestingModule} from '@angular/common/http/testing';

describe('DepartmentalPositionService', () => {
  let service: DepartmentalPositionService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule
      ]
    });
    service = TestBed.inject(DepartmentalPositionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
