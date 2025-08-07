import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss']
})
export class MenuComponent implements OnInit {
  products: any[] = [];

  constructor(
    private productService: ProductService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.products = this.productService.getAll();
  }

  goToDetail(product: any) {
    this.router.navigate(['/detail', product.id]);
  }
  nagivateToHome() {
    this.router.navigate(['/home']).then();
  }

  nagivateToNotFound() {
    this.router.navigate(['/not-found']).then();
  }
}
