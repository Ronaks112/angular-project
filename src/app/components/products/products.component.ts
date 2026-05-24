import { Component } from '@angular/core';
import { Product, ProductService } from '../../services/product.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  imports: [CommonModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent {

  products:Product[]=[]
  constructor(private productService:ProductService)
  {

  }


  ngOnInit()
  {
    this.productService.getProducts()
    .subscribe({
      next:(data)=>this.products=data
    })
  }
}
