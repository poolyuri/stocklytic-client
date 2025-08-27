import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from "@angular/common/http";

import { TokenService } from '@core';

import { BranchModel, IBranch } from "./../models/branch.model";

@Injectable({
  providedIn: 'root'
})
export class BranchService {
  private readonly http = inject(HttpClient);
  private readonly tokenService = inject(TokenService);

  public get guidCompany(): string {
    return this.tokenService.get().guidCompany;
  }

  public get headers(): HttpHeaders {
    return new HttpHeaders({
      'Content-Type': 'application/json'
    });
  }

  getAll() {
    console.log(this.guidCompany);
    return this.http.get<{ isSuccess: boolean; listEntity: BranchModel[] }>(`/branchs/${this.guidCompany}`);
  }

  getById(guidBranch: string) {
    return this.http.get<{ isSuccess: boolean; entity: BranchModel }>(`/branchs/${this.guidCompany}/${guidBranch}`);
  }

  create(branch: BranchModel) {
    return this.http.post<{ isSuccess: boolean; message: string }>(`/branchs`, branch);
  }

  update(branch: BranchModel) {
    return this.http.put<{ isSuccess: boolean; message: string }>(`/branchs`, branch);
  }

  delete(branch: IBranch) {
    const options = { headers: this.headers, body: branch };

    return this.http.delete<{ isSuccess: boolean; message: string }>(`/branchs`, options);
  }
}
