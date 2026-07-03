import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly darkSubject = new BehaviorSubject<boolean>(localStorage.getItem('theme') === 'dark');
  readonly dark$ = this.darkSubject.asObservable();
  constructor() { this.apply(this.darkSubject.value); }
  toggle(): void { this.apply(!this.darkSubject.value); }
  private apply(isDark: boolean): void { this.darkSubject.next(isDark); document.body.classList.toggle('dark', isDark); localStorage.setItem('theme', isDark ? 'dark' : 'light'); }
}
