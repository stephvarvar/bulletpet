import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ManageComponent } from './manage/manage.component';
import { UploadComponent } from './upload/upload.component';
import { ProductsComponent } from './products.component';
import { AngularFireAuthGuard, redirectUnauthorizedTo } from '@angular/fire/compat/auth-guard';

const redirectUnauthorizedToHome = () => redirectUnauthorizedTo('home')

const routes: Routes = [
  {path:'manage/:id', component: ManageComponent, data: { authOnly: true }},
  {path:'upload', component: UploadComponent, data: { authOnly: true }},
  {path:'products/:id', data: { authOnly: true, authGuardPipe: redirectUnauthorizedToHome }, component: ProductsComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProductsRoutingModule { }
