import { Routes } from "@angular/router";
import { CssGrid } from "./css-grid/css-grid";
import { CssHelper } from "./css-helper/css-helper";

export const routes: Routes = [
  { path: 'css-grid', component: CssGrid, data: { animation: 'css-grid' } },
  { path: 'css-helper', component: CssHelper, data: { animation: 'css-helper' } }
];
