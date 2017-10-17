import { Injectable, EventEmitter } from '@angular/core';
import { environment } from '../../environments/environment';
//import { PouchDBService } from './pouchdbservice.service';
import { AlertService } from './alert.service';
import * as PouchDB from 'pouchdb';
import { Md5 } from 'ts-md5/dist/md5';
//PouchDB.plugin(require('pouchdb-authentication'));
// import * as PouchDBAuthentication from'pouchdb-authentication';
// PouchDB.plugin(require('pouchdb-authentication'));
declare function require(a);
PouchDB.plugin(require('pouchdb-authentication'));
import { Headers, Http } from '@angular/http';

import 'rxjs/Rx';
import 'rxjs/add/operator/map';
import 'rxjs/add/operator/timeout';
import 'rxjs/operator/delay';
import 'rxjs/operator/mergeMap';
import 'rxjs/operator/switchMap';

@Injectable()
export class LogginService {
  
  private subscriptions = [];

  private static _isLogged:boolean = false;
  private static serverURL = 'http://52.187.174.120:5984/';
  private static databaseName = "dbusers";
  private static userData:User;
  private static instance: LogginService;
  private static db: PouchDB.Database<{}>;
  
  public static redirectAfterLogin:string='home';
  public static loginEvent:EventEmitter<any> = new EventEmitter();
  
  constructor() {
    /* super();
    this.databaseName = LogginService.databaseName;
    this.init(); */
    LogginService.db = new PouchDB(LogginService.serverURL + "dbusers", {skip_setup: true});
  }

  public static getInstance(){
    if (this.instance == undefined) this.instance = new LogginService();
    return this.instance;
  }

  public static isLogged(){
    return LogginService._isLogged;
  }

  public static testConnection(http:Http){
    let progress = AlertService.showProgress();
    return new Promise<any>((resolve, reject) => {
      http.get(this.serverURL)
      .timeout(3000)
      .map(res => res.json())
      .subscribe(
        data => {
          progress.close();
          resolve(true);
        },
        error =>{
          console.debug('ERROR', error);
          progress.close();
            AlertService.info("No network", "Cannot connect to internet. Do you want to loggin as guest user?")
            .then(r=>{
              if (r == "ok"){
                LogginService._isLogged = true;
                LogginService.userData = new User();
                LogginService.userData.userName = "guest";
                LogginService.userData.fullName = "Guest User";
                LogginService.userData.email = "guest@smartbook.lk";
                LogginService.userData.school = "Smart book";
                LogginService.userData.birthday = "2017-10-02";
                LogginService.userData.grade = "11";
                LogginService.loginEvent.emit(true);
              }
              resolve(r);
            });
          },
        () => console.log('END')
      );
    });
  }

  public static login(credentials){
    let progress = AlertService.showProgress();
    let dbname = new PouchDB(this.serverURL + "dbusers", {skip_setup: true});
    return new Promise<any>((resolve, reject) => {
      dbname.get(credentials[0]).then((udata:any)=>{
        if(Md5.hashStr(credentials[0] === udata._id && credentials[1]) === udata.password){
          console.log("Correct");
          LogginService._isLogged = true;
          this.userData = new User();
          this.userData.userName = udata._id;
          this.userData.fullName = udata.fname;
          this.userData.email = udata.email;
          this.userData.school = udata.school;
          this.userData.birthday = udata.birthday;
          this.userData.grade = udata.grade;
          progress.close();
          LogginService.loginEvent.emit(true);
          resolve(true);
        }
        else{
          console.log("Incorrect");
          LogginService._isLogged = false;
          LogginService.loginEvent.emit(false);
          progress.close();
          resolve(false);
        }
        console.log("User data : " + udata.password);
      })
      .catch(function (err) {
        console.log(err);
        progress.close();
        resolve(false);
      });
    });
  }
  
  public static registerUser(regData){
    console.log("Your name is: " + regData[0]);
    let dbname = new PouchDB(this.serverURL + this.databaseName, {skip_setup: true});
    console.log("New server is : " + this.serverURL + this.databaseName);
    return new Promise<any>((resolve, reject) => {
        this.validateUsername(regData[0]).then(data=>{
        if(data){
          let newuser = {
            _id: regData[0],
            fname: regData[1],
            email: regData[2],
            school: regData[3],
            birthday: regData[4],
            grade: regData[5],
            password: Md5.hashStr(regData[6]),
          }
          dbname.put(newuser).then(function (response) {
            // handle response
            console.log("Succesfully created user");
            AlertService.info("Success", "You have registered successfully. Please use your credentials to login to the system.");
            
            // If guest user data is there, pushing those in to new user db
            LogginService.pushGuestToNewUser(newuser._id);

            resolve(true);
          }).catch(err => {
            console.log(err);
            AlertService.info("Unknown error", err);
            resolve(false);
          });
        }
        else{
          console.log("User already exist");
          AlertService.alert("User already exist", "Please use another username.");
          resolve(false);
        }
      })
    });
    
  }

  public static validateUsername(uname){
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

  public static getUser(){
    return new Promise((resolve, reject) => {
      if (this.userData == undefined){
        let l = setInterval(()=>{
          if (this.userData !== undefined) {
            clearInterval(l);
            resolve(this.userData);
          }
        }, 100);
      } else 
        resolve(this.userData);
    });
  }

  private static pushGuestToNewUser(username){
    let guestdb = new PouchDB("user_guest", {skip_setup: true});
    let newUserdb = new PouchDB(this.serverURL + "user_"+username);
    guestdb.allDocs({include_docs: true})
    .then( ret => {
      newUserdb.put(ret.rows).then( r=>{
        guestdb.close();
        guestdb.destroy();
        newUserdb.close();
      })
    })
    .catch(error => console.log(error) )
  }

}

export class User{
  userName:string;
  fullName:string;
  email:string;
  school:string;
  birthday:string;
  grade:string;
}