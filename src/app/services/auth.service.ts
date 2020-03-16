import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { WebreqService, webReturn } from './webreq.service';
import { UserService } from './user.service';
import { LogginService } from './loggin.service';
import { Common } from './common';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(
    private webreq:WebreqService, 
    private logginService:LogginService, 
    private userservice: UserService,
    private router: Router) { }

  canActivate(next: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean> | Promise<boolean> | boolean {
    if (this.logginService.isLogged()) return true;

    const token = this.userservice.get_settings('token');
    if (token){
      this.webreq.setToken(token);
      this.webreq.validateToken(token).then((r2:webReturn)=>{
        if (r2.status == true){
          Common.variables.time = Number(r2.msg);
          this.webreq.get_user_settings().then((res:any)=>{
            this.logginService.guruLogin(res, state.url);
            return true;
          }).catch(()=>{
            this.router.navigate(['login']), { replaceUrl: true, queryParams: { returnUrl: state.url } };
            return false;
          })
        } else {
          this.router.navigate(['login'], { replaceUrl: true, queryParams: { returnUrl: state.url } });
          return false;
        }
      }).catch(()=>{
        this.router.navigate(['login'], { replaceUrl: true, queryParams: { returnUrl: state.url } });
        return false;
      })
    } else {
      this.router.navigate(['/login'], { replaceUrl: true, queryParams: { returnUrl: state.url } });
      return false;
    }

  }
}
