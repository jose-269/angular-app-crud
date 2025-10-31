import { Injectable } from '@angular/core';
import { ProductModel } from '../models/productsModel';
import { map, Observable, of } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})

export class ProductService {
  
  private products: ProductModel[] = [
    {
      id: 1,
      name: "Mesa Comedor",
      description: "Excelente mesa",
      price: 700
    },
    {
      id: 2,
      name: "Teclado mecnico",
      description: "Excelente teclado",
      price: 500
    },
  ];
  private url: string = 'http://localhost:8082/products';
  constructor(private http:HttpClient) {}

  findAll(): Observable<ProductModel[]>  {
    // return of(this.products);
    return this.http.get(this.url).pipe(
        map((response: any) => response._embedded.products as ProductModel[])
      );
    };


  create(product: ProductModel): Observable<ProductModel> {
    return this.http.post<ProductModel>(this.url, product)
  }

  update(product: ProductModel): Observable<ProductModel> {
    return this.http.put<ProductModel>(`${this.url}/${product.id}`, product)
  }

  remove(id:number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`)
  }
}
