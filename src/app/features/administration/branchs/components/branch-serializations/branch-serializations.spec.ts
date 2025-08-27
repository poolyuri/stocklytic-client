import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BranchSerializations } from './branch-serializations';

describe('BranchSerializations', () => {
  let component: BranchSerializations;
  let fixture: ComponentFixture<BranchSerializations>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BranchSerializations ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BranchSerializations);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
