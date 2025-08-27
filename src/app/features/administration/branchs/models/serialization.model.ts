export interface ISerialization {
  guidCompany: string;
  guidBranch: string;
  idSerialization: number;
  idUser: number;
}

export interface Serialization {
  guidCompany: string;
  guidBranch: string;
  idSerialization: number;
  nameSerialization: string,
  serie: string;
  numberLength: number;
  sequential: number;
  progress: number,
  i007TypeVoucher: number;
  nameTypeVoucher: string;
  i013FormatVoucher: number;
  nameFormatVoucher: string;
  idUser: number;
  idState: number;
}
