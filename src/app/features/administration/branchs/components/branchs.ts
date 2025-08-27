import { AfterViewInit, Component, inject, OnDestroy, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { delay, finalize, Subject, takeUntil } from 'rxjs';

import { BranchService } from '../services/branch.service';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { BranchModel } from '../models/branch.model';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { BranchEdit } from './branch-edit/branch-edit';
import { minHeightDialog, minWidthDialog, PageHeader } from '@shared';
import { BranchDelete } from './branch-delete/branch-delete';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatInputModule } from '@angular/material/input';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatRippleModule } from '@angular/material/core';
import { MatTooltipModule } from '@angular/material/tooltip';
import { BranchSerializations } from './branch-serializations/branch-serializations';

@Component({
  selector: 'app-branchs',
  imports: [
    CommonModule,
    FormsModule,
    MatButtonModule,
    MatCardModule,
    MatDialogModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatMenuModule,
    MatPaginatorModule,
    MatProgressBarModule,
    MatRippleModule,
    MatSortModule,
    MatTableModule,
    MatTooltipModule,
    PageHeader,
  ],
  templateUrl: './branchs.html',
  styleUrl: './branchs.scss',
})
export class Branchs implements AfterViewInit, OnDestroy {
  private readonly branchService = inject(BranchService);
  private readonly dialog = inject(MatDialog);
  private readonly signal$: Subject<void> = new Subject<void>();
  public displayedColumns: string[] = [
    'idBranch',
    'nameBranch',
    'phoneNumber',
    'email',
    'nameUbigeo',
    'fiscalAddress',
    'idState',
  ];

  public dataSource: MatTableDataSource<BranchModel> = new MatTableDataSource();
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  public loading: boolean = false;
  public selectedRow: any;

  ngAfterViewInit(): void {
    this.loading = true;
    this.listAll();
  }

  ngOnDestroy(): void {
    this.signal$.next();
    this.signal$.complete();
  }

  public listAll(): void {
    this.loading = true;
    this.branchService
      .getAll()
      .pipe(
        takeUntil(this.signal$),
        delay(1000),
        finalize(() => (this.loading = false))
      )
      .subscribe({
        next: ({ listEntity }) => {
          this.dataSource = new MatTableDataSource(listEntity);
          this.dataSource.paginator = this.paginator;
          this.dataSource.sort = this.sort;
        },
        error: () => {
          this.loading = false;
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
    this.dialog.open(BranchEdit, {
      minWidth: minWidthDialog(3),
      minHeight: minHeightDialog(3),
      data: { guid: guidCompany },
    })
    .afterClosed().subscribe((result: boolean) => {
      if (result) {
        this.listAll();
      }
    });
  }

  public openDeleteDialog(company: BranchModel): void {
    const dialogRef = this.dialog.open(BranchDelete, {
      data: {
        guid: company.guidBranch,
        message: company.nameBranch,
        idState: company.idState,
      },
    });

    dialogRef.afterClosed().subscribe((result: boolean) => {
      if (result) {
        this.listAll();
      }
    });
  }

  public openSerializationsDialog(guidBranch: string): void {
    this.dialog.open(BranchSerializations, {
      minWidth: minWidthDialog(4),
      data: {
        guid: guidBranch
      }
    });
  }

  public openTemplatesDialog(guidBranch: string): void {

  }
}
