import { TestBed } from '@angular/core/testing';

import { ClazzService } from './clazz.service';
import {HttpClientTestingModule} from '@angular/common/http/testing';

describe('ClazzService', () => {
  let service: ClazzService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule
      ]
    });
    service = TestBed.inject(ClazzService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
