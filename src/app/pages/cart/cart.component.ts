import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { map } from 'rxjs';
import { CartService } from '../../services/cart.service';
import { IProduct } from '../../models/product.model';

type CartRow = { product: IProduct; qty: number; subtotal: number };

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent {

  private cart = inject(CartService);
  private router = inject(Router);
    rows$ = this.cart.items$.pipe(
    map(list => {
      const mapById = new Map<number, CartRow>();
      for (const p of list) {
        const row = mapById.get(p.id);
        if (row) {
          row.qty += 1;
          row.subtotal = row.qty * row.product.price;
        } else {
          mapById.set(p.id, { product: p, qty: 1, subtotal: p.price });
        }
      }
      return Array.from(mapById.values());
    })
  );

  total$ = this.rows$.pipe(
    map(rows => rows.reduce((acc, r) => acc + r.subtotal, 0))
  );

  // Ações de quantidade (nosso CartService guarda a lista "flat"):
  inc(p: IProduct) { this.cart.add(p); }                 // adiciona mais 1
  dec(id: number) { this.cart.removeOne(id); }           // remove 1 unidade
  removeAll(id: number) { this.cart.removeAll(id); }     // remove todas as unidades

  goCheckout() {
    this.router.navigateByUrl('/checkout');
  }

}
