import { Component } from '@angular/core';
import { LoadingService } from '../../../core/services/loading.service';
@Component({ standalone: false, selector: 'app-loading-spinner', template: `<div class="loader" *ngIf="loading.loading$ | async"><span></span></div>`, styles: [`.loader{position:fixed;inset:0;z-index:50;display:grid;place-items:center;background:rgba(0,0,0,.18);backdrop-filter:blur(3px)}span{width:52px;height:52px;border-radius:50%;border:5px solid #fff;border-top-color:var(--primary);animation:spin .8s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}`] })
export class LoadingSpinnerComponent { constructor(public loading: LoadingService) {} }
