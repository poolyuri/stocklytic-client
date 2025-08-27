import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

import {
  CompanyLicenceModel,
  ICompanyLicence,
} from '../models/company-licence.model';

@Injectable({
  providedIn: 'root',
})
export class CompanyLicenceService {
  private readonly http = inject(HttpClient);

  public get headers(): HttpHeaders {
    return new HttpHeaders({
      'Content-Type': 'application/json',
    });
  }

  getAll(guidCompany: string) {
    return this.http.get<{ isSuccess: boolean; listEntity: CompanyLicenceModel[] }>(
      `/companylicences/${guidCompany}`
    );
  }

  create(companyLicence: CompanyLicenceModel) {
    return this.http.post<{ isSuccess: boolean; message: string }>(`/companylicences`, companyLicence);
  }

  delete(companyLicence: ICompanyLicence) {
    const options = { headers: this.headers, body: companyLicence };

    return this.http.delete<{ isSuccess: boolean; message: string }>(`/companylicences`, options);
  }

  renew(companyLicence: ICompanyLicence) {
    return this.http.put<{ isSuccess: boolean; message: string }>(`/companylicences`, companyLicence);
  }
}
