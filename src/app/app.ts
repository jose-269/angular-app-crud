import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgIf } from '@angular/common';
import { Product } from './products/components/product';

@Component({
  selector: 'app-root',
   standalone: true,
  imports: [Product],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title: string = 'Hola mundo angular 20';
  enabled: boolean = false;

  courses: string[] = ['Angular', 'Vue', ]

  setEnabled(): void{
    this.enabled = this.enabled ? false : true;
  }

}
