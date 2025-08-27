import { Component, inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Store } from '@ngrx/store';
import { delay, finalize, map, Observable, Subject, takeUntil } from 'rxjs';
import { SerializationService } from '../../services/serialization.service';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule } from '@angular/material/dialog';
import { DialogData, DynamicColumn, I013_FORMAT_VOUCHER, NotificationService } from '@shared';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Serialization } from '../../models/serialization.model';
import { MatSort } from '@angular/material/sort';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { GrouperDetail } from '@features/configuration/groupers/models/grouper.model';
import { selectAllGroupers } from '@features/configuration/groupers/state/grouper.selector';
import { BranchSerializationDelete } from '../branch-serialization-delete/branch-serialization-delete';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AsyncPipe, CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';


@Component({
  selector: 'app-branch-serializations',
  imports: [
    AsyncPipe,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatDatepickerModule,
    MatDialogModule,
    MatPaginatorModule,
    MatSelectModule,
    MatTableModule,
    MatTooltipModule
  ],
  templateUrl: './branch-serializations.html',
  styleUrls: ['../branchs.scss']
})
export class BranchSerializations implements OnInit, OnDestroy {
  private readonly serializationService = inject(SerializationService);
  private readonly notificationService = inject(NotificationService);
  private readonly store = inject(Store);
  private readonly dialog = inject(MatDialog);
  private readonly signal$: Subject<void> = new Subject<void>();
  public readonly data = inject<DialogData>(MAT_DIALOG_DATA);
  public serializationColumns: DynamicColumn[] = [
    { key: 'idSerialization', display: 'Id', type: 'text', isEdit: false },
    { key: 'nameSerialization', display: 'Nombre', type: 'text', isEdit: false },
    { key: 'serie', display: 'Serie', type: 'text', isEdit: false },
    { key: 'numberLength', display: 'Número Dígitos', type: 'number', isEdit: true },
    { key: 'sequential', display: 'Secuencia', type: 'number', isEdit: true },
    { key: 'progress', display: 'Progreso', type: 'number', isEdit: false },
    { key: 'nameTypeVoucher', display: 'Tipo Voucher', type: 'text', isEdit: false },
    { key: 'i013FormatVoucher', value: 'nameFormatVoucher', display: 'Formato', type: 'ddl', isEdit: true },
    { key: 'idState', display: 'Acciones', action: { isUpdate: true, isDelete: true }, rowEdit: false },
  ];
  public displayedColumns: string[] = this.serializationColumns.map(({ key }) => key);
  public dataSource: MatTableDataSource<Serialization> = new MatTableDataSource();
  public formatVouchers$: Observable<GrouperDetail[]> = this.store.select(selectAllGroupers)
    .pipe(
      map((groupers) => {
        return groupers.find(({ idGrouper }) => idGrouper === I013_FORMAT_VOUCHER)?.grouperDetails || [];
      })
    );
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  public loading: boolean = false;

  ngOnInit(): void {
    this.listAll();
  }

  ngOnDestroy(): void {
    this.signal$.next();
    this.signal$.complete();
  }

  listAll(): void {
    this.loading = true;
    this.serializationService
      .getAll(this.data.guid)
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

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLocaleLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  public openDeleteDialog(serialization: Serialization): void {
    this.dialog
      .open(BranchSerializationDelete, {
        autoFocus: true,
        data: {
          guid: this.data.guid,
          primaryKey: serialization.idSerialization,
          message: serialization.nameSerialization,
          idState: serialization.idState
        }
      })
      .afterClosed()
      .subscribe((result) => {
        if (result) {
          this.listAll();
        }
      });
  }

  public saveSerializarion(serialization: Serialization): void {
    serialization.guidBranch = this.data.guid;
    serialization.numberLength = parseFloat(serialization.numberLength.toString());
    serialization.sequential = parseFloat(serialization.sequential.toString());
    
    this.serializationService.update(serialization)
      .subscribe({
        next: (response) => {
          if (response.isSuccess) {
            this.notificationService.success(response.message);
            this.listAll();
          } else {
            this.notificationService.error(response.message);
          }
        }
      });
  }
}
