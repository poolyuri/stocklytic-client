import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { delay, finalize, map, Observable, Subject, takeUntil } from 'rxjs';

import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule, MatSelectChange } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';

import { TokenData, TokenService } from '@core';
import { 
  Department, 
  DialogData, 
  District, 
  FormErrorMessage, 
  I024_TYPE_REGIME, 
  LoadingButtonDirective, 
  nonZeroValidator, 
  NotificationService, 
  Province, 
  selectUbigeo 
} from '@shared';
import { GrouperDetail } from '@features/configuration/groupers/models/grouper.model';
import { selectAllGroupers } from '@features/configuration/groupers/state/grouper.selector';

import { CompanyService } from '../../services/company.service';
import { CompanyModel } from '../../models/company.model';

@Component({
  selector: 'app-company-edit',
  imports: [
    AsyncPipe,
    LoadingButtonDirective,
    FormsModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatDialogModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatSelectModule,
    MatSlideToggleModule
  ],
  templateUrl: './company-edit.html',
  styleUrl: './../company.scss'
})
export class CompanyEdit implements OnInit, OnDestroy {
  private readonly companyService = inject(CompanyService);
  private readonly notificationService = inject(NotificationService);
  private readonly tokenService = inject(TokenService);
  private readonly formBuilder = inject(FormBuilder);
  private readonly store = inject(Store);
  private readonly dialogRef = inject(MatDialogRef<CompanyEdit>);
  private readonly signal$: Subject<void> = new Subject<void>();
  public readonly data = inject<DialogData>(MAT_DIALOG_DATA);
  public departments: Department[] = [];
  public provinces: Province[] = [];
  public districts: District[] = [];
  public formMessage = FormErrorMessage;
  public loading: boolean = false;

  public tokenData: TokenData = this.tokenService.get();
  private readonly ubigeo$: Observable<Department[]> = this.store.select(selectUbigeo);
  public typeRegimes$: Observable<GrouperDetail[]> = this.store.select(selectAllGroupers)
    .pipe(
      map((groupers) => {
        return groupers.find(({ idGrouper }) => idGrouper === I024_TYPE_REGIME)?.grouperDetails || [];
      })
    );
  public companyForm = this.formBuilder.nonNullable.group({
    idCompany: [0],
    guidCompany: [''],
    documentNumber: ['', [Validators.required, Validators.minLength(11), Validators.maxLength(11)]],
    businessName: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(200)]],
    tradeName: ['', [Validators.minLength(3), Validators.maxLength(200)]],
    phoneNumber: ['', [Validators.minLength(3), Validators.maxLength(9)]],
    email: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50), Validators.email]],
    idDepartment: [0],
    idProvince: [0],
    idDistrict: [0],
    fiscalAddress: ['', [Validators.minLength(3), Validators.maxLength(200)]],
    i024TypeRegime: [0, [Validators.required, nonZeroValidator()]],
    useCash: [false],
    numberDecimal: [2, [Validators.required, Validators.min(1), Validators.max(8)]],
    useWarehouse: [false],
    isInvoiceCredit: [false],
    nameLogo: [''],
    idUser: [0],
    idState: [1]
  });

  ngOnInit(): void {
    this.initSelectData();
    this.setFormValues();
  }

  ngOnDestroy(): void {
    this.signal$.next();
    this.signal$.complete();
  }

  private initSelectData(): void {
    this.ubigeo$
      .pipe(takeUntil(this.signal$))
      .subscribe((departments: Department[]) => {
        this.departments = departments;
      });
  }

  private setFormValues(): void {
    if (this.data.guid !== '') {
      this.companyService.getById(this.data.guid)
        .pipe(takeUntil(this.signal$))
        .subscribe(({ isSuccess, entity }) => {
          if (isSuccess && entity) {
            if (entity.idDepartment !== 0) {
              this.provinces =
                this.departments.find(d => d.idDepartment === entity.idDepartment)?.provinces || [];

              if (entity.idProvince !== 0) {
                this.districts =
                  this.provinces.find(p => p.idDepartment === entity.idDepartment &&
                    p.idProvince === entity.idProvince)?.districts || [];
              }
            }
            
            this.companyForm.patchValue(entity);
          }
        });
    }
  }

  public onDepartmentChange(change: MatSelectChange): void {
    if (change.value) {
      this.provinces =
        this.departments.find(d => d.idDepartment === change.value)?.provinces || [];
    } else {
      this.provinces = [];
    }
    this.districts = [];
  }

  public onProvinceChange(change: MatSelectChange): void {
    if (change.value) {
      this.districts =
        this.provinces.find(p => p.idProvince === change.value)?.districts || [];
    } else {
      this.districts = [];
    }
  }

  public onSave(): void {
    if (this.companyForm.invalid) {
      this.companyForm.markAllAsTouched();
      return;
    }

    const company: CompanyModel = this.companyForm.getRawValue();
    company.idUser = this.tokenData.idUser;
    this.loading = true;

    const request$: Observable<any> = company.guidCompany === ''
      ? this.companyService.create(company)
      : this.companyService.update(company);

    request$
      .pipe(delay(1000), finalize(() => (this.loading = false)))
      .subscribe({
        next: (response) => {
          if (response.isSuccess) {
            this.notificationService.success(response.message);
            this.dialogRef.close(true);
          } else {
            this.notificationService.error(response.message);
            this.dialogRef.close(false);
          }
        },
        error: () => {
          this.dialogRef.close(false);
        }
      });
  }
}
