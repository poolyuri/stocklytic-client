export interface ICompanyLicence {
  guidCompany: string;
  idCompanyLicence: number;
}

export class CompanyLicenceModel {
  constructor(
    public guidCompany: string,
    public idCompanyLicence: number,
    public i025TypeLicence: number,
    public nameTypeLicence: string,
    public i026StateLicence: number,
    public nameStateLicence: string,
    public dateLicenceStart: null | Date,
    public dateLicenceFinal: null | Date,
    public priceMonth: number,
    public priceTotal: number,
    public idState: number
  ) { }
}