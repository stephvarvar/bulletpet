import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class NavService {
  visible = false

  constructor() { }

  isNavOpen() {
    return this.visible
  }

  isNavClosed(){
    return !this.visible
  }

  toggleNav() {
    this.visible = !this.visible
  }
  
}
