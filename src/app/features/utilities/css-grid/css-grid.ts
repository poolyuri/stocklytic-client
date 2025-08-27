import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { MatCardModule } from '@angular/material/card';

import { PageHeader } from '@shared';

@Component({
  selector: 'app-css-grid',
  imports: [RouterLink, MatCardModule, PageHeader],
  templateUrl: './css-grid.html',
  styleUrl: './css-grid.scss'
})
export class CssGrid {

}
