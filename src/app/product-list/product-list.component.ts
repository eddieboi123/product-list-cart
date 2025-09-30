import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ServicesFunctionService } from '../services/service.function.service';


@Component({
  selector: 'app-product-list',
  imports: [FormsModule, CommonModule],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent {
  searchQuery = '';
  products: any[] =[];

  constructor(private method:ServicesFunctionService){}

  ngOnInit(){
    this.products = this.method.getProducts();
  }

  get filteredProduct(){
    return this.products.filter(product => 
      product.name.toLowerCase().includes(this.searchQuery.toLowerCase())
    );
  }

  addToCart(products: any){
    this.method.addToCart(products);
    alert("added");
  }
}
