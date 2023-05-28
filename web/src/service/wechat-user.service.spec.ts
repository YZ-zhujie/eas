import { TestBed } from '@angular/core/testing';

import { WechatUserService } from './wechat-user.service';

describe('WechatUserService', () => {
  let service: WechatUserService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(WechatUserService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
