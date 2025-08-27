import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { AsyncPipe, DatePipe, DecimalPipe } from '@angular/common';
import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { map, Observable, firstValueFrom, delay, finalize } from 'rxjs';
import { Store } from '@ngrx/store';

import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import {
  MatDatepickerInputEvent,
  MatDatepickerModule,
} from '@angular/material/datepicker';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogModule,
} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSelectChange, MatSelectModule } from '@angular/material/select';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';

import {
  DialogData,
  FormErrorMessage,
  I025_TYPE_LICENCE,
  I025_TYPE_LICENCE_BIMESTRAL,
  LoadingButtonDirective,
  DisabledControlDirective,
  NotificationService,
  COMPANY_LICENCE_INSERTED,
} from '@shared';

import { GrouperDetail } from '@features/configuration/groupers/models/grouper.model';
import { selectAllGroupers } from '@features/configuration/groupers/state/grouper.selector';

import { CompanyLicenceModel } from '../../models/company-licence.model';
import { CompanyLicenceService } from '../../services/company-licence.service';
import { CompanyLicenceDelete } from './company-licence-delete';

@Component({
  selector: 'app-company-licence',
  imports: [
    AsyncPipe,
    DatePipe,
    DecimalPipe,
    DisabledControlDirective,
    LoadingButtonDirective,
    FormsModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatChipsModule,
    MatDatepickerModule,
    MatDialogModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatPaginatorModule,
    MatProgressBarModule,
    MatSelectModule,
    MatTableModule,
    MatTooltipModule
  ],
  templateUrl: './company-licence.html',
  styleUrl: './../company.scss',
})
export class CompanyLicence implements OnInit {
  private readonly store = inject(Store);
  private readonly companyLicenceService = inject(CompanyLicenceService);
  private readonly notificationService = inject(NotificationService);
  private readonly formBuilder = inject(FormBuilder);
  private readonly dialog = inject(MatDialog);
  public readonly data = inject<DialogData>(MAT_DIALOG_DATA);
  public displayedColumns: string[] = [
    'idCompanyLicence',
    'nameTypeLicence',
    'dateLicenceStart',
    'dateLicenceFinal',
    'priceMonth',
    'priceTotal',
    'nameStateLicence',
    'idState',
  ];
  public formMessage = FormErrorMessage;
  public loadingResults: boolean = false;
  public loadingSave: boolean = false;
  private valueMonthlyLicence: number = 0;
  private monthlyLicence: number = 0;
  public minDateLicenceStart = new Date();
  public dataSource: MatTableDataSource<CompanyLicenceModel> =
    new MatTableDataSource();
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  public typesLicences$: Observable<GrouperDetail[]> = this.store
    .select(selectAllGroupers)
    .pipe(
      map((groupers) => {
        return (
          groupers.find(({ idGrouper }) => idGrouper === I025_TYPE_LICENCE)
            ?.grouperDetails || []
        );
      })
    );
  public companyLicenceForm = this.formBuilder.nonNullable.group({
    guidCompany: [this.data.guid],
    idCompanyLicence: [0],
    i025TypeLicence: [0, [Validators.required]],
    nameTypeLicence: [''],
    i026StateLicence: [0],
    nameStateLicence: [''],
    dateLicenceStart: [null as Date | null, [Validators.required]],
    dateLicenceFinal: [null as Date | null],
    priceMonth: [
      0,
      [Validators.required, Validators.min(1), Validators.max(999)],
    ],
    priceTotal: [0],
    idState: [1],
  });

  public ngOnInit(): void {
    this.listAll();
  }

  private listAll(): void {
    this.loadingResults = true;
    this.companyLicenceService
      .getAll(this.data.guid)
      .pipe(
        delay(1000),
        finalize(() => (this.loadingResults = false))
      )
      .subscribe({
        next: ({ listEntity }) => {
          this.dataSource = new MatTableDataSource(listEntity);
          this.dataSource.paginator = this.paginator;
        }
      });
  }

  public onChangeDate(event: MatDatepickerInputEvent<Date>): void {
    const { value } = event;
    this.setDateValues(value);
  }

  public async onSelectTypeLicence(change: MatSelectChange): Promise<void> {
    if (change.value) {
      const groupers = await firstValueFrom(this.typesLicences$);
      const grouperDetail = groupers.find(
        (t) => t.idGrouperDetail === change.value
      );
      this.valueMonthlyLicence = grouperDetail!.number1;
      this.monthlyLicence = grouperDetail!.number2;

      if (grouperDetail!.idGrouperDetail === I025_TYPE_LICENCE_BIMESTRAL) {
        this.companyLicenceForm.get('priceMonth')!.disable();
        this.companyLicenceForm.get('priceMonth')!.setValue(0.0);
      } else {
        this.companyLicenceForm.get('priceMonth')!.enable();
      }
    } else {
      this.valueMonthlyLicence = 0;
      this.monthlyLicence = 0;
    }

    const priceMonthControl = this.companyLicenceForm.get('priceMonth');
    const priceMonth = priceMonthControl
      ? parseFloat(String(priceMonthControl.value))
      : 0;
    this.calculatePriceTotal(priceMonth);
    this.setDateValues(this.companyLicenceForm.get('dateLicenceStart')!.value);
  }

  public onChangePrice(event: Event): void {
    const priceMonth = parseFloat((event.target as HTMLInputElement).value);
    this.calculatePriceTotal(priceMonth);
  }

  private setDateValues(date: Date | null): void {
    if (date && this.monthlyLicence !== 0) {
      let newDate = new Date(date);
      newDate.setMonth(newDate.getMonth() + this.monthlyLicence);
      this.companyLicenceForm.get('dateLicenceFinal')!.setValue(newDate);
    } else {
      this.companyLicenceForm.get('dateLicenceFinal')!.setValue(null);
    }
  }

  private calculatePriceTotal(priceMonth: number): void {
    this.companyLicenceForm
      .get('priceTotal')!
      .setValue(Number((this.valueMonthlyLicence * priceMonth).toFixed(2)));
  }

  public openDeleteDialog(idCompanyLicence: number): void {
    this.dialog
      .open(CompanyLicenceDelete, {
        autoFocus: true,
        data: {
          guid: this.data.guid,
          primaryKey: idCompanyLicence,
          number1: 0,
        },
      })
      .afterClosed()
      .subscribe((result: boolean) => {
        if (result) {
          this.listAll();
        }
      });
  }

  public openRenewDialog(): void {
    const inProgress = this.dataSource.filteredData.find(
      (t) => t.i026StateLicence === 3
    );

    if (inProgress !== undefined) {
      this.notificationService.warn(COMPANY_LICENCE_INSERTED);
      return;
    }

    this.dialog
      .open(CompanyLicenceDelete, {
        autoFocus: true,
        data: {
          guid: this.data.guid,
          primaryKey: 0,
          number1: 1,
        },
      })
      .afterClosed()
      .subscribe((result: boolean) => {
        if (result) {
          this.listAll();
        }
      });
  }

  public onSave(): void {
    let companyLicence: CompanyLicenceModel = this.companyLicenceForm.getRawValue();
    this.loadingSave = true;

    companyLicence.priceMonth = parseFloat(
      companyLicence.priceMonth.toString()
    );
    companyLicence.priceTotal = parseFloat(
      companyLicence.priceTotal.toString()
    );

    this.companyLicenceService
      .create(companyLicence)
      .pipe(
        delay(1000),
        finalize(() => this.loadingSave = false)
      )
      .subscribe({
        next: (response) => {
          if (response.isSuccess) {
            this.notificationService.success(response.message);
            this.companyLicenceForm.reset();          
            this.listAll();
          } else {
            this.notificationService.error(response.message);
          }
        },
      });
  }
}
