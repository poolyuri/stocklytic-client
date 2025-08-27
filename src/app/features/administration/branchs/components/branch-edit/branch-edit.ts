import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { delay, finalize, Observable, Subject, takeUntil } from 'rxjs';

import { MatButtonModule } from '@angular/material/button';

import { BranchService } from '../../services/branch.service';
import { MatDialogModule, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule, MatSelectChange } from '@angular/material/select';

import { 
  Department, 
  DialogData, 
  District, 
  FormErrorMessage, 
  LoadingButtonDirective, 
  NotificationService, 
  Province, 
  selectUbigeo 
} from '@shared';
import { TokenData, TokenService } from '@core';

import { BranchModel } from '../../models/branch.model';

@Component({
  selector: 'app-branch-edit',
  imports: [
    LoadingButtonDirective,
    FormsModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatDialogModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatSelectModule
  ],
  templateUrl: './branch-edit.html',
  styleUrl: './../branchs.scss'
})
export class BranchEdit implements OnInit, OnDestroy {
  private readonly store = inject(Store);
  private readonly formBuilder = inject(FormBuilder);
  private readonly branchService = inject(BranchService);
  private readonly notificationService = inject(NotificationService);
  private readonly tokenService = inject(TokenService);
  private readonly dialogRef = inject(MatDialogRef<BranchEdit>);
  private readonly signal$: Subject<void> = new Subject<void>();
  public readonly data = inject<DialogData>(MAT_DIALOG_DATA);
  public departments: Department[] = [];
  public provinces: Province[] = [];
  public districts: District[] = [];
  public formMessage = FormErrorMessage;
  public loading: boolean = false;

  public tokenData: TokenData = this.tokenService.get();
  private readonly ubigeo$: Observable<Department[]> = this.store.select(selectUbigeo);
  public branchForm = this.formBuilder.nonNullable.group({
    guidCompany: [''],
    idBranch: [0],
    guidBranch: [''],
    nameBranch: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(200)]],
    phoneNumber: ['', [Validators.minLength(3), Validators.maxLength(9)]],
    email: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50), Validators.email]],
    idDepartment: [0],
    idProvince: [0],
    idDistrict: [0],
    nameUbigeo: [''],
    fiscalAddress: ['', [Validators.minLength(3), Validators.maxLength(200)]],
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
      this.branchService.getById(this.data.guid)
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

            this.branchForm.patchValue(entity);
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
    if (this.branchForm.invalid) {
      this.branchForm.markAllAsTouched();
      return;
    }

    const branch: BranchModel = this.branchForm.getRawValue();
    branch.guidCompany = this.tokenData.guidCompany;
    branch.idUser = this.tokenData.idUser;
    this.loading = true;

    const request$: Observable<any> = branch.guidBranch === ''
      ? this.branchService.create(branch)
      : this.branchService.update(branch);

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
