import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { switchMap } from 'rxjs';
import { productService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-detail',
  imports: [CommonModule, RouterModule],
  standalone: true,
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.scss'
})
export class ProductDetaiComponent {

  private route = inject(ActivatedRoute);
  private productService = inject(productService);
  private cart = inject(CartService);

  product$ = this.route.paramMap.pipe(
    switchMap(params => this.productService.getById(Number(params.get('id'))))
  );

  addToCart(p: any){
    this.cart.add(p);
  }
}
