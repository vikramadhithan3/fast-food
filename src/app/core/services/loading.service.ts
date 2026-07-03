import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
@Injectable({ providedIn: 'root' })
export class LoadingService { private readonly subject = new BehaviorSubject(false); readonly loading$ = this.subject.asObservable(); show(){ this.subject.next(true); } hide(){ this.subject.next(false); } }
