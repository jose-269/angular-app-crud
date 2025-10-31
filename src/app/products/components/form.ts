import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from './product';
import { ProductModel } from '../models/productsModel';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'product-form',
  imports: [FormsModule],
  templateUrl: './form.html',
  styleUrl: './form.css'
})
export class Form {

  @Input() product: ProductModel = {
    id: 0,
    name: '',
    description: '',
    price: 0
  };

  @Output() newProductEvent = new EventEmitter();

  onSubmit(productForm: NgForm): void {
    if (productForm.valid) {
      this.newProductEvent.emit(this.product);
      console.log(this.product)

    } 
    productForm.reset();
    productForm.resetForm();
  }

  clean():void {
    this.product = new ProductModel();
  }

}
