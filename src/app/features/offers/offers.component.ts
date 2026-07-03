import { Component, OnInit } from '@angular/core';
import { Offer } from '../../core/models/product.model';
import { MenuService } from '../../core/services/menu.service';
import { ToastService } from '../../core/services/toast.service';
@Component({ standalone: false, selector: 'app-offers', templateUrl: './offers.component.html', styleUrls: ['./offers.component.scss'] })
export class OffersComponent implements OnInit { offers: Offer[] = []; coupon = ''; constructor(private menu: MenuService, private toast: ToastService) {} ngOnInit(){ this.menu.getOffers().subscribe(o => this.offers = o); } copy(code: string){ navigator.clipboard?.writeText(code); this.toast.show(`Coupon ${code} copied`); } apply(){ this.toast.show(this.coupon ? `Coupon ${this.coupon.toUpperCase()} applied` : 'Enter a coupon code', this.coupon ? 'success' : 'error'); } }
