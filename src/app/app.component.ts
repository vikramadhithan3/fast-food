import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-root',
  template: `
    <app-navbar></app-navbar>
    <app-loading-spinner></app-loading-spinner>
    <main><router-outlet></router-outlet></main>
    <app-footer></app-footer>
    <app-toast></app-toast>
  `
})
export class AppComponent {}
