import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [MatToolbarModule],
  template: `
    <mat-toolbar color="primary" style="margin-top: 40px; justify-content: center;">
      <span>© {{ currentYear }} FromPower</span>
    </mat-toolbar>
  `
})
export class Footer {
  readonly currentYear = new Date().getFullYear();
}


