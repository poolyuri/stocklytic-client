import { Component, inject } from '@angular/core';
import { delay, finalize } from 'rxjs';

import { MatButtonModule } from '@angular/material/button';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';

import {
  DialogData,
  LoadingButtonDirective,
  NotificationService,
} from '@shared';

import { ICompany } from '../../models/company.model';
import { CompanyService } from '../../services/company.service';

@Component({
  selector: 'app-company-delete',
  imports: [LoadingButtonDirective, MatButtonModule, MatDialogModule],
  templateUrl: './company-delete.html',
  styleUrl: './../company.scss',
})
export class CompanyDelete {
  private readonly companyService = inject(CompanyService);
  private readonly notificationService = inject(NotificationService);
  private readonly dialogRef = inject(MatDialogRef<CompanyDelete>);
  public readonly data = inject<DialogData>(MAT_DIALOG_DATA);
  public loading: boolean = false;

  public onDelete(): void {
    const company: ICompany = {
      guidCompany: this.data.guid,
    };
    this.loading = true;

    this.companyService
      .delete(company)
      .pipe(
        delay(1000),
        finalize(() => (this.loading = false))
      )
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
        },
      });
  }
}
