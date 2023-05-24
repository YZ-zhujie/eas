import { TestBed } from '@angular/core/testing';

import { MajorService } from './major.service';
import {HttpClientModule} from '@angular/common/http';

describe('MajorService', () => {
  let service: MajorService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        HttpClientModule
      ]
    });
    service = TestBed.inject(MajorService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
