export interface ICompany {
  guidCompany: string;
}

export class CompanyModel {
  constructor(
    public idCompany: number,
    public guidCompany: string,
    public documentNumber: string,
    public businessName: string,
    public tradeName: string,
    public phoneNumber: string,
    public email: string,
    public idDepartment: number,
    public idProvince: number,
    public idDistrict: number,
    public fiscalAddress: string,
    public i024TypeRegime: number,
    public useCash: boolean,
    public numberDecimal: number,
    public useWarehouse: boolean,
    public isInvoiceCredit: boolean,
    public nameLogo: string,
    public idUser: number,
    public idState: number
  ) { }
}