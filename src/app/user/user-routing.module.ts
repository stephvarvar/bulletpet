import { NgModule } from '@angular/core';
import { AngularFireAuthGuard, redirectUnauthorizedTo } from '@angular/fire/compat/auth-guard';
import { RouterModule, Routes } from '@angular/router';
import { AccountComponent } from '../component/account/account.component';

const redirectUnauthorizedToHome = () => redirectUnauthorizedTo('home')

const routes: Routes = [
  {path:'account', data: { authOnly: true, authGuardPipe: redirectUnauthorizedToHome }, component: AccountComponent, canActivate: [AngularFireAuthGuard]},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UserRoutingModule { }
