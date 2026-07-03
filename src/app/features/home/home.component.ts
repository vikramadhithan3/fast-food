import { Component, OnInit } from '@angular/core';
import { Product } from '../../core/models/product.model';
import { MenuService } from '../../core/services/menu.service';
@Component({ standalone: false, selector: 'app-home', templateUrl: './home.component.html', styleUrls: ['./home.component.scss'] })
export class HomeComponent implements OnInit {
  featured: Product[] = [];
  constructor(private menu: MenuService) {}
  ngOnInit(): void { this.menu.getFeatured().subscribe(items => this.featured = items); }
}
