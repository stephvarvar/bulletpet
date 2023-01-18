import { Component, OnInit } from '@angular/core';
import { CartService } from 'src/app/service/cart.service';
import { ModalService } from 'src/app/service/modal.service';
import { AuthService } from 'src/app/service/auth.service';


@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {

  public totalItem : number = 0;

  constructor(
    private cartService : CartService,
    public modal: ModalService,
    public auth: AuthService,

     ) {}
      

  ngOnInit(): void {
   this.cartService.getProducts()
  .subscribe(res=>{
    this.totalItem = res.length;
  })
  }

  openModal($event: Event){
    $event.preventDefault()

    this.modal.toggleModal('auth')
  }



}
