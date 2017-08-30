import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute, Params } from '@angular/router';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  email = '';
  password = '';

  constructor(
    private router: Router,
    private userService: UserService,
  ) {
    UserService.loginEvent.subscribe((val)=>{
      if (val) this.router.navigate(['home']);
    });
  }

  ngOnInit() {
  }

  login(){
    UserService.login(true);
  }

  register(){
    this.router.navigate(['register']);
  }
}
