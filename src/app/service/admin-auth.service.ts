import { Injectable } from '@angular/core';
import { AngularFireDatabase } from '@angular/fire/compat/database'
import firebase from 'firebase/compat';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AdminAuthService {

 

  constructor(
    private db:AngularFireDatabase,
  ) {

   }
 
  saveUser(user:firebase.User){
    this.db.object('/users/'+user.uid).update({
      name: user.displayName,
      email: user.email
  })   
}
  getUserByUid(uid: string){
    this.db.object('/users/'+uid)
    .snapshotChanges()
    .pipe(
      map(user=>{
        let objectUser: any = user.payload.val();
        objectUser.id=user.payload.key;
        return objectUser
      })
    )
  }


}