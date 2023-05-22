import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClassRepresentativeIndexComponent } from './class-representative-index.component';

describe('ClassRepresentativeIndexComponent', () => {
  let component: ClassRepresentativeIndexComponent;
  let fixture: ComponentFixture<ClassRepresentativeIndexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ClassRepresentativeIndexComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ClassRepresentativeIndexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
