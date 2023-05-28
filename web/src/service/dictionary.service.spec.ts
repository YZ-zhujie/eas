import { TestBed } from '@angular/core/testing';

import { DictionaryService } from './dictionary.service';
import {HttpClientTestingModule} from '@angular/common/http/testing';

describe('DictionaryService', () => {
  let service: DictionaryService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule
      ]
    });
    service = TestBed.inject(DictionaryService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
