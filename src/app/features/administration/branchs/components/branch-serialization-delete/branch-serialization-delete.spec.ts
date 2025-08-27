import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BranchSerializationDelete } from './branch-serialization-delete';

describe('BranchSerializationDelete', () => {
  let component: BranchSerializationDelete;
  let fixture: ComponentFixture<BranchSerializationDelete>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BranchSerializationDelete ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BranchSerializationDelete);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
