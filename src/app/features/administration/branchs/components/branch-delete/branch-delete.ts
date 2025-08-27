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

import { IBranch } from '../../models/branch.model';
import { BranchService } from '../../services/branch.service';

@Component({
  selector: 'app-branch-delete',
  imports: [LoadingButtonDirective, MatButtonModule, MatDialogModule],
  templateUrl: './branch-delete.html',
  styleUrl: './../branchs.scss'
})
export class BranchDelete {
  private readonly branchService = inject(BranchService);
  private readonly tokenService = inject(TokenService);
  private readonly notificationService = inject(NotificationService);
  private readonly dialogRef = inject(MatDialogRef<BranchDelete>);
  private readonly tokenData: TokenData = this.tokenService.get();
  public readonly data = inject<DialogData>(MAT_DIALOG_DATA);
  public loading: boolean = false;

  public onDelete(): void {
    const branch: IBranch = {
      guidCompany: this.tokenData.guidCompany,
      guidBranch: this.data.guid
    };
    this.loading = true;

    this.branchService
      .delete(branch)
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
