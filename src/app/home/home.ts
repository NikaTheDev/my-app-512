import { Component } from '@angular/core';
import { ProductCard } from '../product-card/product-card';
import { IProduct } from '../models/product.model';
import { rawData } from './data';
import { ProductService } from '../service/product-service';

@Component({
  selector: 'app-home',
  imports: [ProductCard],
  templateUrl: './home.html',
  styleUrl: './home.css',
})

export class Home {
  productsList: IProduct[] = rawData;

  constructor(private newService: ProductService) {}

  msg() {
    this.newService.showMsg();
  }
  // next
  // error
  // complete
}
