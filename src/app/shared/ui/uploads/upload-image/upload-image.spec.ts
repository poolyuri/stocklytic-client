import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { UploadImage } from './upload-image';

describe('UploadImageComponent', () => {
  let component: UploadImage;
  let fixture: ComponentFixture<UploadImage>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ UploadImage ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UploadImage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
