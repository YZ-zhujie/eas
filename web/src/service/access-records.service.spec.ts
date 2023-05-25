import { TestBed } from '@angular/core/testing';

import { AccessRecordsService } from './access-records.service';
import {HttpClientTestingModule} from '@angular/common/http/testing';

describe('AccessRecordsService', () => {
  let service: AccessRecordsService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule
      ]
    });
    service = TestBed.inject(AccessRecordsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
