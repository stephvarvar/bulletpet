import { trigger, state, style, animate, transition } from '@angular/animations';
import { Component, OnInit, OnChanges } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { NavService } from 'src/app/service/nav.service';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations'


@Component({
  selector: 'app-nav',
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.css'],
  animations: [
    trigger('openClose', [
      // ...
      state('open', style({
        display: 'block',
        opacity: 1,
        backgroundColor: 'yellow'
      })),
      state('closed', style({
        display: 'none',
        opacity: 0.5,
        backgroundColor: 'green'
      })),
      transition('* => closed', [
        animate('500ms cubic-bezier(0.35, 0, 0.25, 1')
      ]),
      transition('* => open', [
        animate('500ms cubic-bezier(0.35, 0, 0.25, 1')
      ]),
    ]),
  ],
})


export class NavComponent implements OnInit {

  constructor(
    public nav: NavService,

    ) { }

  ngOnInit(): void {
  }

  
  openNav() {
    
    this.nav.toggleNav()
    
  }


  closeNav() {

    this.nav.toggleNav()

      }
}

