import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TestItemIndexComponent } from './test-item-index.component';

describe('TestItemIndexComponent', () => {
  let component: TestItemIndexComponent;
  let fixture: ComponentFixture<TestItemIndexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TestItemIndexComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TestItemIndexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
