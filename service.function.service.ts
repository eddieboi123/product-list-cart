import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ServicesFunctionService {

  private products = [
    {name: 'aguy', stock: 3, price: 150},
    {name: 'miguel', stock: 5, price: 1500},
    {name: 'jiro', stock: 1, price: 375},
  ];

  getProducts(){
    return this.products;
  }

  cartItems:any[] = [];
  getCartItems(){
    return this.cartItems;
  }


  addToCart(product:any){
    if(product.stock>0){
      product.stock-=1;

      const existingItem = this.cartItems.find(item => item.name === product.name);
      if(existingItem){
        existingItem.cartStock+=1;
      }
      else{
        this.cartItems.push({...product, cartStock:1});
      }
    }
  }

  getCartTotalItems(){
    let total = 0;
    for(let item of this.cartItems){
      total += item.cartStock;
    }
    return total;
  }

  getCartTotalPrice(){
    let total = 0;
    for(let item of this.cartItems){
      total += item.price * item.cartStock;
    }
    return total;
  }
}

