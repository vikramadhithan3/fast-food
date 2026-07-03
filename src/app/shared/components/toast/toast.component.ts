import { Component } from '@angular/core';
import { ToastService } from '../../../core/services/toast.service';
@Component({ standalone: false, selector: 'app-toast', template: `<div class="toast" *ngIf="toast.toast$ | async as t" [class]="'toast '+t.type">{{ t.message }}</div>`, styles: [`.toast{position:fixed;right:22px;bottom:22px;z-index:60;background:var(--text);color:var(--bg);padding:14px 18px;border-radius:16px;box-shadow:var(--shadow);font-weight:900;animation:slide .25s ease}.toast.success{border-left:5px solid #21c55d}.toast.error{border-left:5px solid var(--primary)}.toast.info{border-left:5px solid var(--secondary)}@keyframes slide{from{transform:translateY(20px);opacity:0}}`] })
export class ToastComponent { constructor(public toast: ToastService) {} }
