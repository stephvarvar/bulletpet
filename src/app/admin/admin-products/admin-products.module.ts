import { Component, OnInit, OnDestroy } from '@angular/core';
import { ApiService } from 'src/app/service/api.service';
import { CartService } from 'src/app/service/cart.service';
import { ProductService } from 'src/app/service/product.service';


@Component({
  selector: 'app-shop',
  templateUrl: './shop.component.html',
  styleUrls: ['./shop.component.css']
})
export class AdminProductsModule implements OnInit, OnDestroy {

  public productList: any ;
  constructor(
    public productService: ProductService,
    private cartService : CartService ) {
    this.productService.getProducts()
    }

  ngOnInit(): void {

    window.addEventListener('scroll', this.handleScroll)

    this.addtocart
  }

  ngOnDestroy(): void {

    window.removeEventListener('scroll', this.handleScroll)

  }

  addtocart(item: any){
    this.cartService.addtoCart(item);
  }



  handleScroll = () => {
    const { scrollTop, offsetHeight} = document.documentElement
    const { innerHeight } = window

    const bottomOfWindow = Math.round(scrollTop) + innerHeight === offsetHeight

    if(bottomOfWindow) {
      this.productService.getProducts()
    }
  }
}

