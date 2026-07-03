import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
export interface Toast { message: string; type: 'success' | 'error' | 'info'; }
@Injectable({ providedIn: 'root' })
export class ToastService {
  private readonly toastSubject = new BehaviorSubject<Toast | null>(null);
  readonly toast$ = this.toastSubject.asObservable();
  show(message: string, type: Toast['type'] = 'success'): void { this.toastSubject.next({ message, type }); setTimeout(() => this.toastSubject.next(null), 2800); }
}
