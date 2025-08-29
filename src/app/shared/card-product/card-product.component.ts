import { Component, Input, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IProduct } from '../../models/product.model';
import { RouterModule } from '@angular/router';
import { CartService } from '../../services/cart.service';
@Component({
  selector: 'app-card-product',
  imports: [RouterModule, CommonModule],
  standalone: true,
  templateUrl: './card-product.component.html',
  styleUrl: './card-product.component.scss'
})

export class CardProductComponent {
  @Input() product!: IProduct; 

  private cart = inject(CartService);

  added = signal(false);

  addToCart() {
    this.cart.add(this.product);      // adiciona 1 unidade do produto
    this.added.set(true);             // mostra feedback
    setTimeout(() => this.added.set(false), 1200);
  }
}
