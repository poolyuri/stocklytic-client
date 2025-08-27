import { Routes } from '@angular/router';
import { Company } from './companies/components/company';
import { Branchs } from './branchs/components/branchs';


export const routes: Routes = [
  { path: 'company',  component: Company },
  { path: 'branch', component: Branchs }
];