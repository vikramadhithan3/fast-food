import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Category } from '../../../core/models/product.model';

@Component({ standalone: false, selector: 'app-search-bar', templateUrl: './search-bar.component.html', styleUrls: ['./search-bar.component.scss'] })
export class SearchBarComponent {
  @Input() categories: Category[] = [];
  @Output() searchChange = new EventEmitter<string>();
  @Output() categoryChange = new EventEmitter<Category | 'All'>();
  selected: Category | 'All' = 'All';
}
