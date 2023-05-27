import { TestBed } from '@angular/core/testing';

import { LabProjectService } from './lab-project.service';
import {HttpClientTestingModule} from '@angular/common/http/testing';

describe('LabProjectService', () => {
  let service: LabProjectService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule
      ]
    });
    service = TestBed.inject(LabProjectService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
