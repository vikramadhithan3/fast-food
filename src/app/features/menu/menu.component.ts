import { Component, OnInit } from '@angular/core';
import { Category, Product } from '../../core/models/product.model';
import { MenuService } from '../../core/services/menu.service';
import { LoadingService } from '../../core/services/loading.service';
@Component({ standalone: false, selector: 'app-menu', templateUrl: './menu.component.html', styleUrls: ['./menu.component.scss'] })
export class MenuComponent implements OnInit {
  products: Product[] = []; filtered: Product[] = []; categories = this.menu.categories; search = ''; category: Category | 'All' = 'All';
  constructor(private menu: MenuService, private loading: LoadingService) {}
  ngOnInit(): void { this.loading.show(); this.menu.getProducts().subscribe(products => { this.products = products; this.apply(); this.loading.hide(); }); }
  setSearch(value: string) { this.search = value.toLowerCase(); this.apply(); }
  setCategory(value: Category | 'All') { this.category = value; this.apply(); }
  apply(): void { this.filtered = this.products.filter(p => (this.category === 'All' || p.category === this.category) && [p.name, p.description, p.category].join(' ').toLowerCase().includes(this.search)); }
}
