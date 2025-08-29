import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CartService } from '../../services/cart.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.scss'
})
export class CheckoutComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private cart = inject(CartService);


  form: FormGroup = this.fb.group({
    nome: ['', Validators.required, Validators.minLength(3)],
    email: ['', Validators.required, Validators.email],
    endereco: ['', [Validators.required, Validators.minLength(5)]],
  });

  submit(){
    if (this.form.invalid) return;
    
    this.cart.clear();
    const message = 'Compra finalizada com sucesso! Obrigada';

    this.router.navigateByUrl('/', { state: { success: message } });
 
  }

  get f(){ return this.form.controls;}
}
