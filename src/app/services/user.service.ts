import { Injectable, EventEmitter } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { environment } from '../../environments/environment';
import { PouchDBService } from './pouchdbservice.service';
import * as PouchDB from 'pouchdb';
import {Md5} from 'ts-md5/dist/md5';
//PouchDB.plugin(require('pouchdb-authentication'));
// import * as PouchDBAuthentication from'pouchdb-authentication';
// PouchDB.plugin(require('pouchdb-authentication'));
declare function require(a);
PouchDB.plugin(require('pouchdb-authentication'));

@Injectable()
export class UserService extends PouchDBService {
  private static _isLogged:boolean = false;
  private static redirectAfterLogin:string='home';

  public static loginEvent:EventEmitter<any> = new EventEmitter();

  subscriptions = [];

  constructor(
      private router: Router,
      private pdb: PouchDBService,
  ) {
    super();
    this.serverURL = "http://127.0.0.1:5984/";
    this.databaseName = "dbusers";
    this.init();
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
   
  // static login(val = true){
  //   UserService._isLogged = val;
  //   UserService.loginEvent.emit(val);
  //   /* return new Promise((resolve, reject) => {
  //     resolve(UserService._isLogged);
  //   }); */
  // }

  static login(credentials){
    let dbname = new PouchDB("http://127.0.0.1:5984/dbusers", {skip_setup: true});
    return new Promise<any>((resolve, reject) => {
        dbname.get(credentials[0]).then(data=>{
        let udata:any = data;
        if(Md5.hashStr(credentials[0] === udata._id && credentials[1]) === udata.password){
          console.log("Correct");
          UserService._isLogged = true;
          UserService.loginEvent.emit(true);
          resolve(true);
        }
        else{
          console.log("Incorrect");
          UserService._isLogged = false;
          UserService.loginEvent.emit(false);
          resolve(false);
        }
        console.log("User data : " + udata.password);
      }).catch(function (err) {
          console.log(err);
          resolve(false);
      });
    });
  }
  
  public registerUser(regData){
    console.log("Your name is: " + regData[0]);
    let dbname = new PouchDB(this.serverURL + this.databaseName, {skip_setup: true});
    console.log("New server is : " + this.serverURL + this.databaseName);
    // dbname.signup();
    return new Promise<any>((resolve, reject) => {
        this.validateUsername(regData[0]).then(data=>{
        if(data){
          dbname.put({
            _id: regData[0],
            fname: regData[1],
            email: regData[2],
            school: regData[3],
            birthday: regData[4],
            grade: regData[5],
            password: Md5.hashStr(regData[6]),
          }).then(function (response) {
            // handle response
            console.log("Succesfully created user");
            resolve(true);
          }).catch(function (err) {
            console.log(err);
            resolve(false);
          });
        }
        else{
          console.log("User already there");
          resolve(false);
        }
      })
    });
    
  }

  public validateUsername(uname){
    let dbname = new PouchDB(this.serverURL + this.databaseName, {skip_setup: true});
    return new Promise<any>((resolve, reject) => {
      dbname.allDocs().then(data=>{
      console.log(data);
      for (let i = 0; i < data.rows.length; i++) {
        console.log("Username is : " + data.rows[i].id);
        if(data.rows[i].id === uname){
          console.log("Username already taken");
          resolve(false);
        }
      }
      resolve(true);
    });
    });
  }

}
