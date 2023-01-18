import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';

import { NotFoundComponent } from './not-found/not-found.component';
import { AppRoutingModule } from './app-routing.module';


import { ProductsModule } from './products/products.module';

import { AppComponent } from './app.component';
import { CartComponent } from './component/cart/cart.component';
import { ShopComponent } from './component/shop/shop.component';
import { HeaderComponent } from './component/header/header.component';
import { LinksComponent } from './component/links/links.component';
import { FooterComponent } from './component/footer/footer.component';
import { NavComponent } from './component/nav/nav.component';
import { HomeComponent } from './component/home/home.component';
import { AccountComponent } from './component/account/account.component';


import { UserModule } from './user/user.module';
import { SharedModule } from './shared/shared.module';

import { AngularFireModule } from '@angular/fire/compat';
import { environment } from 'src/environments/environment';
import { AngularFireAuthModule } from '@angular/fire/compat/auth';
import { AngularFirestoreModule } from '@angular/fire/compat/firestore';
import { AngularFireStorageModule } from '@angular/fire/compat/storage'
import { ReactiveFormsModule } from '@angular/forms'



@NgModule({
  declarations: [   
    NotFoundComponent,
    AppComponent,
    CartComponent,
    ShopComponent,
    HeaderComponent,
    LinksComponent,
    FooterComponent,
    AccountComponent,
    NavComponent,
    HomeComponent,

    
  ],
  imports: [
    BrowserModule,    
    HttpClientModule,
    UserModule,
    ProductsModule,
    AngularFireModule.initializeApp(environment.firebase),
    AngularFireAuthModule,
    AngularFirestoreModule,
    AppRoutingModule,
    AngularFireStorageModule,
    SharedModule,
    ReactiveFormsModule,

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
