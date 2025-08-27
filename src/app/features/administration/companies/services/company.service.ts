import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

import { CompanyModel, ICompany } from '../models/company.model';

@Injectable({
  providedIn: 'root',
})
export class CompanyService {
  private readonly http = inject(HttpClient);

  public get headers(): HttpHeaders {
    return new HttpHeaders({
      'Content-Type': 'application/json',
    });
  }

  getAll() {
    return this.http.get<{ isSuccess: boolean; listEntity: CompanyModel[] }>(
      `/companies`
    );
  }

  getById(guidCompany: string) {
    return this.http.get<{ isSuccess: boolean; entity: CompanyModel }>(
      `/companies/${guidCompany}`
    );
  }

  create(company: CompanyModel) {
    return this.http.post<{ isSuccess: boolean; message: string }>(`/companies`, company);
  }

  update(company: CompanyModel) {
    return this.http.put<{ isSuccess: boolean; message: string }>(`/companies`, company);
  }

  delete(company: ICompany) {
    const options = { headers: this.headers, body: company };

    return this.http.delete<{ isSuccess: boolean; message: string }>(`/companies`, options);
  }
}
