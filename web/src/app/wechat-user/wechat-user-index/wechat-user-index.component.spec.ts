import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WechatUserIndexComponent } from './wechat-user-index.component';

describe('WechatUserIndexComponent', () => {
  let component: WechatUserIndexComponent;
  let fixture: ComponentFixture<WechatUserIndexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ WechatUserIndexComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(WechatUserIndexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
