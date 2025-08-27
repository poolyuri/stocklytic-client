import { Component, inject } from '@angular/core';
import { delay, finalize } from 'rxjs';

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

import { ISerialization } from '../../models/serialization.model';
import { SerializationService } from '../../services/serialization.service';

@Component({
  selector: 'app-branch-serialization-delete',
  imports: [LoadingButtonDirective, MatButtonModule, MatDialogModule],
  templateUrl: './branch-serialization-delete.html',
  styleUrls: ['../branchs.scss']
})
export class BranchSerializationDelete {
  private readonly serializationService = inject(SerializationService);
  private readonly tokenService = inject(TokenService);
  private readonly notificationService = inject(NotificationService);
  private readonly dialogRef = inject(MatDialogRef<BranchSerializationDelete>);
  private readonly tokenData: TokenData = this.tokenService.get();
  public readonly data = inject<DialogData>(MAT_DIALOG_DATA);
  public loading: boolean = false;

  public onDelete(): void {
    const serialization: ISerialization = {
      guidCompany: this.tokenData.guidCompany,
      guidBranch: this.data.guid,
      idSerialization: this.data.primaryKey,
      idUser: this.tokenData.idUser
    };
    this.loading = true;

    this.serializationService
      .delete(serialization)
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
