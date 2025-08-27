import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [MatToolbarModule, MatButtonModule, MatIconModule, RouterModule],
  template: `
    <mat-toolbar color="primary">
      <button mat-button routerLink="/">
        <mat-icon>flash_on</mat-icon>
        <span style="margin-left: 6px;">FromPower</span>
      </button>
      <span style="flex: 1 1 auto;"></span>
      <button mat-stroked-button color="accent" routerLink="/auth/login" style="margin-right: 8px;">
        <mat-icon>login</mat-icon>
        <span style="margin-left: 6px;">Login</span>
      </button>
      <button mat-flat-button color="accent" routerLink="/auth/register">
        <mat-icon>person_add</mat-icon>
        <span style="margin-left: 6px;">Register</span>
      </button>
    </mat-toolbar>
  `
})
export class Header {}


