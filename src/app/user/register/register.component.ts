import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute, Params } from '@angular/router';

import {MdSnackBar} from '@angular/material';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent implements OnInit {

  constructor(
        private router: Router,
        public snackBar: MdSnackBar
  ) { }

  ngOnInit() {
  }

  register() {
    let snackBarRef = this.snackBar.open('Registration Successful', 'ok', {
      duration: 3000
    });
    let ss = snackBarRef.afterDismissed().subscribe(() => {
      console.log('The snack-bar was dismissed');
      this.login();
      ss.unsubscribe();
    });
  }

  login() {
    this.router.navigate(["login"])
  }

}
