import { Component, inject } from '@angular/core';
import { delay, finalize, Observable } from 'rxjs';

import { MatButtonModule } from '@angular/material/button';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';

import { TokenData, TokenService } from '@core';
import {
  DialogData,
  LoadingButtonDirective,
  NotificationService,
} from '@shared';

import { CompanyLicenceService } from '../../services/company-licence.service';
import { ICompanyLicence } from '../../models/company-licence.model';

@Component({
  selector: 'app-company-licence-delete',
  imports: [LoadingButtonDirective, MatButtonModule, MatDialogModule],
  template: `
    <mat-dialog-content>
      @if (data.number1 === 0) {
      <p>¿Está seguro de terminar la licencia?</p>
      } @if (data.number1 === 1) {
      <p>
        ¿Está seguro de renovar la licencia?.<br />
        Se generará una nueva boleta o factura.
      </p>
      }
    </mat-dialog-content>
    <mat-dialog-actions>
      <button matButton="filled" [loading]="loading" (click)="onDelete()">
        Aceptar
      </button>
      <button matButton="filled" mat-dialog-close cdkFocusInitial>
        Cancelar
      </button>
    </mat-dialog-actions>
  `,
  styleUrls: ['../company.scss'],
})
export class CompanyLicenceDelete {
  private readonly companyLicenceService = inject(CompanyLicenceService);
  private readonly tokenService = inject(TokenService);
  private readonly notificationService = inject(NotificationService);
  public readonly data = inject<DialogData>(MAT_DIALOG_DATA);
  private readonly dialogRef = inject(
    MatDialogRef<CompanyLicenceDelete>
  );
  public loading: boolean = false;
  public tokenData: TokenData = this.tokenService.get();

  onDelete(): void {
    const companyLicence: ICompanyLicence = {
      guidCompany: this.data.guid,
      idCompanyLicence: this.data.primaryKey,
    };
    this.loading = true;

    const request$: Observable<any> =
      this.data.number1 === 0
        ? this.companyLicenceService.delete(companyLicence)
        : this.companyLicenceService.renew(companyLicence);

    request$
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
