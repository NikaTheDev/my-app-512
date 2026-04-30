import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  showMsg() {
    alert('service test: works');
  }
  showMsg1() {
    alert('service test: works');
  }
  showMsg2() {
    alert('service test: works');
  }
}
