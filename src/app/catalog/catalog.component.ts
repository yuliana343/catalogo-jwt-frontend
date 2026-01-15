import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { Category } from '../models/category.model';
import { Product } from '../models/product.model';

import { CategoryService } from '../services/category.service';
import { ProductService } from '../services/product.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-catalog',
  templateUrl: './catalog.component.html',
  styleUrls: ['./catalog.component.css']
})
export class CatalogComponent implements OnInit {

  categories: Category[] = [];
  products: Product[] = [];
  selectedCategoryId: number | null = null;

  loading = false;
  message = '';

  constructor(
    private categoryService: CategoryService,
    private productService: ProductService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.categoryService.getAll().subscribe({
      next: (data) => this.categories = data,
      error: () => this.message = 'No se pudo cargar categorías'
    });
  }

  onCategoryChange(): void {
    this.message = '';
    this.products = [];

    if (this.selectedCategoryId == null) {
      return;
    }

    this.loading = true;

    this.productService.getByCategory(this.selectedCategoryId).subscribe({
      next: (data) => {
        this.products = data;
        if (data.length === 0) {
          this.message = 'No hay productos en esta categoría';
        }
      },
      error: (err) => {
        if (err.status === 401 || err.status === 403) {
          this.message = 'Sesión expirada. Inicie sesión nuevamente.';
          this.authService.logout();
          this.router.navigate(['/login']);
        } else {
          this.message = 'Error cargando productos';
        }
      },
      complete: () => this.loading = false
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
