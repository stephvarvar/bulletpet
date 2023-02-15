import { Component, OnInit } from '@angular/core';
import { ApiService } from 'src/app/service/api.service';
import { CartService } from 'src/app/service/cart.service';

@Component({
  selector: 'app-shop',
  templateUrl: './shop.component.html',
  styleUrls: ['./shop.component.css']
})
export class ShopComponent implements OnInit {

  public productList: any ;
  constructor(private apiu : ApiService, private cartService : CartService ) { }

  ngOnInit(): void {


this.addtocart

  }
  addtocart(item: any){
    this.cartService.addtoCart(item);
  }

}