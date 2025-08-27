export interface Department {
  idDepartment: number;
  departmentName: string;
  provinces: Province[];
}

export interface Province {
  idDepartment: number;
  idProvince: number;
  provinceName: string;
  districts: District[];
}

export interface District {
  idDepartment: number;
  idProvince: number;
  idDistrict: number;
  districtName: string;
}
