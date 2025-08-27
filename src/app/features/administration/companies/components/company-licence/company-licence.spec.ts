import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompanyLicence } from './company-licence';

describe('CompanyLicence', () => {
  let component: CompanyLicence;
  let fixture: ComponentFixture<CompanyLicence>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompanyLicence]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CompanyLicence);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
