import { Component, OnInit } from '@angular/core';
import { ProductService } from '../services/product.services';
import { ProductModel } from '../models/productsModel';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Form } from './form';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [RouterOutlet, CommonModule, Form],
  templateUrl: './product.html',
  styleUrl: './product.css'
})
export class Product implements OnInit {

  products: ProductModel[] = [];

  productSelected: ProductModel = new ProductModel;

  constructor(private service: ProductService) {}

  ngOnInit(): void {
    this.service.findAll().subscribe(products => this.products = products)
  }

  addProduct(product: ProductModel) :void {
    if(product.id>0) {
      this.service.update(product).subscribe(productUpdated =>{

        this.products = this.products.map(prod => {
         if (prod.id == product.id) {
           return {...productUpdated}
         }
         return prod;
        });
      });


    } else {
      // this.products.push(product);
      this.service.create(product).subscribe(productNew => {
        this.products = [...this.products, {...productNew}]
      })
      // this.products = [...this.products, {...product, id: new Date().getTime()}] //Sin backend

    }
    this.productSelected = new ProductModel();
  }


  onRemoveProduct(id: number): void {
    this.service.remove(id).subscribe(() => {
      this.products = this.products.filter(prod => prod.id !== id);
      this.productSelected = new ProductModel();

    })

  }

  onUpdateProduct(productRow: ProductModel) :void {
    this.productSelected = {...productRow};
  }

  

}
