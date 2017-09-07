import { Injectable, EventEmitter } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { environment } from '../../environments/environment';

@Injectable()
export class UserService {
  private static _isLogged:boolean = false;
  private static redirectAfterLogin:string='home';

  public static loginEvent:EventEmitter<any> = new EventEmitter();

  subscriptions = [];

  constructor(
      private router: Router,
  ) {
    this.subscriptions.push(this.router.events.subscribe(data => {
      if (data instanceof NavigationEnd){
        const url = data.urlAfterRedirects ? data.urlAfterRedirects : data.url;
        let i = url.indexOf('/', 1);
        i = i > 0 ? i - 1 : url.length;
        let _currentPage = url.substr(1, i);
        
          if (!UserService.isLogged() && 
            _currentPage != '' && 
            _currentPage != "data" && 
            _currentPage != "login" && 
            _currentPage != "register"){
              UserService.redirectAfterLogin = url;
              this.router.navigate(['']);
            }
      }
    }));
  }

  ngOnDestroy() {
    this.subscriptions.forEach(element => {
      element.unsubscribe();
    });
  }

  static isLogged(){
    return UserService._isLogged;
  }
   
  static login(val = true){
    UserService._isLogged = val;
    UserService.loginEvent.emit(val);
    /* return new Promise((resolve, reject) => {
      resolve(UserService._isLogged);
    }); */
  }

}
