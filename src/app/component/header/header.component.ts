import { Component, OnInit } from '@angular/core';
import { CartService } from 'src/app/service/cart.service';
import { ModalService } from 'src/app/service/modal.service';
import { AuthService } from 'src/app/service/auth.service';
import { AdminService } from 'src/app/service/admin.service';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { AdminAuthService } from 'src/app/service/admin-auth.service';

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
    private login: AdminService,
    private user: AdminAuthService,
    public admin: AdminService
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

  openModalAdmin($event: Event){
    $event.preventDefault()

    this.modal.toggleModal('admin')
  }

  isAuthenticatedWithAdmin(){
    this.admin.isAuthenticatedWithDelay$
  }

}
