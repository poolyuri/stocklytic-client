import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CssHelper } from './css-helper';

describe('CssHelper', () => {
  let component: CssHelper;
  let fixture: ComponentFixture<CssHelper>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CssHelper]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CssHelper);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
