import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CartComponent } from './component/cart/cart.component';
import { ShopComponent } from './component/shop/shop.component';
import { AccountComponent } from './component/account/account.component';
import { HomeComponent } from './component/home/home.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { AngularFireAuthGuard, redirectUnauthorizedTo } from '@angular/fire/compat/auth-guard';

const redirectUnauthorizedToHome = () => redirectUnauthorizedTo('home')

const routes: Routes = [
  {path:'', redirectTo:'/', pathMatch:'full'},
  {path:'shop', component: ShopComponent},
  {path:'cart', component: CartComponent},
  {path:'account', data: { authOnly: true, authGuardPipe: redirectUnauthorizedToHome }, component: AccountComponent, canActivate: [AngularFireAuthGuard]},
  {path:'home', component: HomeComponent},
  {path: '**', component: NotFoundComponent},
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
