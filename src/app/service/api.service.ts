import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  constructor(private http : HttpClient) { }

  getProduct(){
    return this.http.get<any>("https://firebasestorage.googleapis.com/v0/b/bullet-pet.appspot.com/o/products")
    .pipe(map((res:any)=>{
      return res;
    }))
  }
}
