import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ServicesFunctionService } from '../services/service.function.service'

@Component({
  selector: 'app-cart',
  imports: [CommonModule, FormsModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent {
  cartItems: any[] =[];

  constructor(private method: ServicesFunctionService){};

  ngOnInit(){
    this.cartItems = this.method.getCartItems();
  }

  get totalItems(){
    return this.method.getCartTotalItems();
  }
  get totalPrice(){
    return this.method.getCartTotalPrice();
  }
}
