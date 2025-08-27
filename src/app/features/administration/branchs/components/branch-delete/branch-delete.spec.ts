import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BranchDelete } from './branch-delete';

describe('BranchDelete', () => {
  let component: BranchDelete;
  let fixture: ComponentFixture<BranchDelete>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BranchDelete]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BranchDelete);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
