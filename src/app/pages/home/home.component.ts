import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { productService } from '../../services/product.service';
import { CardProductComponent } from '../../shared/card-product/card-product.component';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, map, startWith, switchMap } from 'rxjs';

@Component({
  selector: 'app-home',
  imports: [ CommonModule, CardProductComponent, ReactiveFormsModule],
  standalone: true,
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  private productService = inject(productService);

  successMsg = signal<string | null>(null);
  search = new FormControl('', { nonNullable: true });

  products$ = this.productService.getAll();

  filtered$ = this.search.valueChanges.pipe(
    startWith(''),
    debounceTime(250),
    switchMap(term =>
      this.products$.pipe(
        map(list =>
          list.filter(p =>
            (p.title + ' ' + p.description).toLowerCase()
              .includes((term ?? '').toLowerCase())
          )
        )
      )
    )
  );

  ngOnInit(): void {
   const msg = history.state?.success as string | undefined;
   if (msg) {
     this.successMsg.set(msg);
     setTimeout(() => this.successMsg.set(null), 3500);
    }
  }
}
