import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DictionaryIndexComponent } from './dictionary-index.component';

describe('DictionaryIndexComponent', () => {
  let component: DictionaryIndexComponent;
  let fixture: ComponentFixture<DictionaryIndexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DictionaryIndexComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DictionaryIndexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
