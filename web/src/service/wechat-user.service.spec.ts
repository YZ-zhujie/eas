import { TestBed } from '@angular/core/testing';

import { WechatUserService } from './wechat-user.service';
import {HttpClientTestingModule} from '@angular/common/http/testing';

describe('WechatUserService', () => {
  let service: WechatUserService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule
      ]
    });
    service = TestBed.inject(WechatUserService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
