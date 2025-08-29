import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { IProduct } from '../models/product.model';

@Injectable({ providedIn: 'root' })

export class CartService {
  private readonly _items$ = new BehaviorSubject<IProduct[]>([]);
  readonly items$ = this._items$.asObservable();

  add(item: IProduct) {
    this._items$.next([...this._items$.value, item]);
  }

  remove(id: number) {
    this._items$.next(this._items$.value.filter(p => p.id !== id));
  }

  removeOne(id: number) {
    const copy = [...this._items$.value];
    const index = copy.findIndex(p => p.id === id);
    if (index >= 0) {
      copy.splice(index, 1);
      this._items$.next(copy);
    }
  }

  removeAll(id: number) {
    this._items$.next(this._items$.value.filter(p => p.id !== id));
  }

  clear() { this._items$.next([]); }

  get itemsSnapshot() { return this._items$.value; }
}
