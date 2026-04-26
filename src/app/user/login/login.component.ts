import { Component, OnInit } from '@angular/core';
import { AngularFireAuth } from '@angular/fire/compat/auth'
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  credentials = {
    email: '',
    password: ''
  }

  constructor(
    private auth: AngularFireAuth,
    private router: Router
    ) { }

  ngOnInit(): void {
  }
  
  showAlert = false
  alertMsg = 'Please wait! Your account is being logged in...'
  alertColor = 'blue'
  inSubmission = false

  async login() {
    this.showAlert = true
    this.alertMsg = 'Please wait! Your account is being logged in...'
    this.alertColor = 'blue'  
    this.inSubmission = true

    try {
      await this.auth.signInWithEmailAndPassword(
        this.credentials.email, this.credentials.password
      )
    } catch(e) {
      this.alertMsg = 'An unexpected error occured, please try again later.'
      this.alertColor = 'red'
      this.inSubmission = false

      console.log(e)
      return
    } 

      this.alertMsg = 'Success! Your account has been logged in.'
      this.alertColor = 'green'
  }
}
