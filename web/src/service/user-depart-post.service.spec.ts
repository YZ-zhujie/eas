import { TestBed } from '@angular/core/testing';

import { UserDepartPostService } from './user-depart-post.service';
import {HttpClientTestingModule} from '@angular/common/http/testing';

describe('UserDepartPostService', () => {
  let service: UserDepartPostService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule
      ]
    });
    service = TestBed.inject(UserDepartPostService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
