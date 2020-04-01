import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class WebreqService {
  
  appzone = 'https://admin.guru.lk/appzone/v1/';
  appzone_headers:HttpHeaders;

  default_headers = new HttpHeaders({
    "Content-Type": "application/json",
    "app": "XRN8UXVJF99QD94ANS4TU4FQ5FGXSEXH",
    "cache-control": "no-cache",
    "Postman-Token": "316cd708-e732-47b6-b1d7-c5e79c7139a0",
  });

  constructor(public http:HttpClient) {
    this.appzone_headers = new HttpHeaders({
      "Content-Type": "application/json",
      "app": "XRN8UXVJF99QD94ANS4TU4FQ5FGXSEXH",
      "cache-control": "no-cache",
      "Postman-Token": "316cd708-e732-47b6-b1d7-c5e79c7139a0",
    });
  }

  request(api:string, data:any = {}, headers:HttpHeaders = new HttpHeaders()){
    let _headers = this.appzone_headers;
    headers.keys().forEach((v,i)=>{
      _headers = _headers.append(v, headers.get(v));
    });

    if (!environment.production) _headers = _headers.append('production', "false");

    const pr = this.http.post(this.appzone + api, data, {headers: _headers}).toPromise();
    pr.then((result: any) => {
      console.log(result);
    });
    return pr;
  }

  login(number:string){
    const data = {
      "phone": number,
      "name": ""
    };
    return this.request('auth/login-phone', data);
  }

  setToken(token){
    this.appzone_headers = new HttpHeaders();

    this.default_headers.keys().forEach((v,i)=>{
      this.appzone_headers = this.appzone_headers.append(v, this.default_headers.get(v));
    })

    this.appzone_headers = this.appzone_headers.append('Authorization', `Bearer ${token}`);
  }

  validateToken(token){
    const data = {
      "token": token
    };
    return this.request('auth/validate-token', data);
  }

  otpVerify(number:string, otp:string){
    const data = {
      "phone": number,
      "otp": otp
    };
    return this.request('auth/verify-phone', data);
  }

  products(data:any){
    /* const data = {
      "product": product
    }; */
    if (!data) data = {};
    return this.request('product', data);
  }

  purchase(product:number, phone:string='', otp:string=''){
    const data = {
      "product": product,
      "phone": phone,
      "otp": otp,
    };
    return this.request('order/buy', data);
  }

  serialActivation(product:number, serial:string){
    const data = {
      "product": product,
      "serial": serial
    };
    return this.request('order/serial-activate', data);
  }

  get_purchases(){
    const data = {};
    return this.request('order/purchases', data);
  }

  app_settings(type:string = ""){
    const data = {
      "type": type,
    };
    return this.request('settings/app', data);
  }

  set_user_settings(type:string, name:string, value:string){
    const data = {
      "type": type,
      "name": name,
      "value": value
    };
    return this.request('settings/set-user', data);
  }

  get_user_settings(type:string = "", name:string = ''){
    const data = {
      "name": name,
      "type": type,
    };
    return this.request('settings/user', data);
  }

  remove_user_settings(type:string = "", name:string = ''){
    const data = {
      "name": name,
      "type": type,
    };
    return this.request('settings/remove-user', data);
  }
}


export class webReturn {
  status:boolean
  msg:string
  data:any
}