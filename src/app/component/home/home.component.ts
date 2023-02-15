import { Component, OnInit } from '@angular/core';
import { getStorage, ref } from "firebase/storage";
import { BehaviorSubject } from 'rxjs';



@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  public cartItemList : any =[]
  public productList = new BehaviorSubject<any>([]);


  constructor() { }

  ngOnInit(): void {

  }
  
  getProducts(){
    return this.productList.asObservable();
  }

  setProduct(product : any) {
    this.cartItemList.push(...product);
    this.productList.next(product);
  }

// Get a reference to the storage service, which is used to create references in your storage bucket
storage = getStorage();

// Create a storage reference from our storage service
storageRef = ref(this.storage, 'products');



}
