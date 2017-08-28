import { Injectable } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { environment } from '../../environments/environment';

@Injectable()
export class UserService {
  public _isLogged:boolean = true;
  private static redirectAfterLogin:string='home';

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
        
        if (environment.production)
          if (!this._isLogged && 
            _currentPage != '' && 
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

  isLogged(){
    return this._isLogged;
  }
  
  login(val = true){
    this._isLogged = val;
    return new Promise((resolve, reject) => {
      resolve(this._isLogged);
    });
  }

}
