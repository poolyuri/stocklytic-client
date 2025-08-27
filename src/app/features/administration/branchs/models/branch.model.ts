export interface IBranch {
  guidCompany: string;
  guidBranch: string;
}

export class BranchModel {
  constructor(
    public guidCompany: string,
    public idBranch: number,
    public guidBranch: string,
    public nameBranch: string,
    public phoneNumber: string,
    public email: string,
    public idDepartment: number,
    public idProvince: number,
    public idDistrict: number,
    public nameUbigeo: string,
    public fiscalAddress: string,
    public idUser: number,
    public idState: number
  ) { }
}