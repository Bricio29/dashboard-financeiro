import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CategoryExpenseCardComponent } from './category-expense-card.component';

describe('CategoryExpenseCardComponent', () => {
  let component: CategoryExpenseCardComponent;
  let fixture: ComponentFixture<CategoryExpenseCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CategoryExpenseCardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CategoryExpenseCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
