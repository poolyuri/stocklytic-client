import { AfterViewInit, Component, inject, OnDestroy, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { finalize, BehaviorSubject, delay, takeUntil, Subject } from 'rxjs';

import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatRippleModule } from '@angular/material/core';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';

import { minHeightDialog, minWidthDialog, PageHeader } from '@shared';

import { CompanyEdit } from './company-edit/company-edit';
import { CompanyDelete } from './company-delete/company-delete';
import { CompanyLicence } from './company-licence/company-licence';
import { CompanyModel } from '../models/company.model';
import { CompanyService } from '../services/company.service';

@Component({
  selector: 'app-company',
  imports: [
    CommonModule,
    FormsModule,
    MatButtonModule,
    MatCardModule,
    MatDialogModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatPaginatorModule,
    MatProgressBarModule,
    MatRippleModule,
    MatSortModule,
    MatTableModule,
    MatTooltipModule,
    PageHeader
  ],
  templateUrl: './company.html',
  styleUrl: './company.scss',
})
export class Company implements AfterViewInit, OnDestroy {
  private readonly companyService = inject(CompanyService);
  private readonly dialog = inject(MatDialog);
  private readonly signal$: Subject<void> = new Subject<void>();
  public displayedColumns: string[] = [
    'idCompany',
    'documentNumber',
    'businessName',
    'useCash',
    'idState',
  ];

  public dataSource: MatTableDataSource<CompanyModel> = new MatTableDataSource();
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  
  private readonly loadingSubject = new BehaviorSubject<boolean>(false);
  public isLoadingResults$ = this.loadingSubject.asObservable();
  
  get isLoadingResults(): boolean {
    return this.loadingSubject.value;
  }
  set isLoadingResults(value: boolean) {
    this.loadingSubject.next(value);
  }
  
  public selectedRow: any;

  ngOnDestroy(): void {
    this.signal$.next();
    this.signal$.complete();
  }

  ngAfterViewInit(): void {
    this.isLoadingResults = true;
    this.listAll();
  }

  public listAll(): void {
    this.isLoadingResults = true;
    this.companyService
      .getAll()
      .pipe(
        delay(1000),
        takeUntil(this.signal$),
        finalize(() => {
          this.isLoadingResults = false;
        })
      )
      .subscribe({
        next: ({ listEntity }) => {
          this.dataSource = new MatTableDataSource(listEntity);
          this.dataSource.paginator = this.paginator;
          this.dataSource.sort = this.sort;
        }
      });
  }

  public applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLocaleLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  public openEditDialog(guidCompany: string = ''): void {
    const dialogRef = this.dialog.open(CompanyEdit, {
      minWidth: minWidthDialog(3),
      minHeight: minHeightDialog(6),
      data: { guid: guidCompany },
    });

    dialogRef.afterClosed().subscribe((result: boolean) => {
      if (result) {
        this.listAll();
      }
    });
  }

  public openDeleteDialog(company: CompanyModel): void {
    const dialogRef = this.dialog.open(CompanyDelete, {
      data: {
        guid: company.guidCompany,
        message: company.businessName,
        idState: company.idState,
      },
    });

    dialogRef.afterClosed().subscribe((result: boolean) => {
      if (result) {
        this.listAll();
      }
    });
  }

  public openLicenceDialog(company: CompanyModel): void {
    this.dialog.open(CompanyLicence, {
      minWidth: minWidthDialog(3),
      data: {
        guid: company.guidCompany,
      },
    });
  }
}
