import { Component, OnInit, OnChanges } from '@angular/core';
import { NavService } from 'src/app/service/nav.service';


@Component({
  selector: 'app-nav',
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.css']
})


export class NavComponent implements OnInit {

  constructor(
    public nav: NavService,

    ) { }

  ngOnInit(): void {
  }

  
  openNav($event: Event) {
  
    $event.preventDefault()
    
    this.nav.toggleNav()
  }


  closeNav($event: Event) {

    $event.preventDefault()

    this.nav.toggleNav()

      }
}

