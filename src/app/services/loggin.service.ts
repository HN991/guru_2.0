import { Injectable, EventEmitter } from '@angular/core';
import { environment } from '../../environments/environment';
import { AlertService } from './alert/alert.service';
import * as PouchDB from 'pouchdb';
import { Md5 } from 'ts-md5/dist/md5';
declare function require(a);
PouchDB.plugin(require('pouchdb-authentication'));
import { Headers, Http } from '@angular/http';
import {AppDefaultsService} from './app-defaults.service';

import 'rxjs/add/operator/timeout';

@Injectable()
export class LogginService {
  private static _isLogged = false;
  public static _isLoggedGuest = false;
  private static serverURL = 'http://52.187.174.120:5984/';
  private static databaseName = 'dbusers';
  public static userData:User;
  private static instance: LogginService;
  public static redirectAfterLogin:string='home';
  public static loginEvent:EventEmitter<any> = new EventEmitter();

  private subscriptions = [];

  private authDB;

  constructor() {
    LogginService._isLogged = false;
    LogginService._isLoggedGuest = false;
    this.authDB = new PouchDB(LogginService.serverURL + '_users') as any;
  }

  // tslint:disable-next-line:member-ordering
  public static isLogged() {
    return LogginService._isLogged;
  }

  // public static softLogout(){
  //   LogginService._isLogged = false;
  // }

  public logout(){
    // LogginService._isLogged = false;
    sessionStorage.removeItem('_12');
    sessionStorage.removeItem('_21');
    this.authDB.logout(function(err,response){
        if(err){

        }
        console.log(response);
    });
    LogginService.loginEvent.emit({action:'logout', value: true});
  }

  // tslint:disable-next-line:member-ordering
  // public testConnection(http:Http){
  //   let progress = AlertService.showProgress();
  //   return new Promise<any>((resolve, reject) => {
  //     http.get(LogginService.serverURL)
  //     .timeout(5000)
  //     .subscribe(
  //       data => {
  //         progress.close();
  //         resolve(true);
  //       },
  //       error =>{
  //         console.debug('ERROR', error);
  //         progress.close();
  //         reject(false);
  //       },
  //       () => console.log('END')
  //     );
  //   });
  // }

  public checkExistingCredentials(){
    return new Promise<any>((resolve, reject) => {
      //load session data
      let u = sessionStorage.getItem('_12');
      if (u) {
        let p = sessionStorage.getItem('_21');
        
        this.login({username:u, password:p}).then(val =>{
          resolve(val===200);        
        })
      }else{
        resolve(false);
      }
    });
  }

  private checkPsswd(){

  }

  public static loginAsGuest(){
    this._isLogged = true;
    this._isLoggedGuest = true;
    this.userData = new User();
    this.userData.userName = 'guest';
    this.userData.fullName = 'Guest User';
    this.userData.email = '';
    this.userData.school = '';
    this.userData.birthday = '';
    this.userData.grade = '';
    this.userData.image = 'assets/profile/default_profile.png';
    


      if(localStorage.getItem('birthday')){
        this.userData.birthday=localStorage.getItem('birthday')
      }
      if(localStorage.getItem('email')){
          this.userData.email =localStorage.getItem('email') 
      }
      if(localStorage.getItem('fullName')){
          this.userData.fullName=  localStorage.getItem('fullName');
      }
      if(localStorage.getItem('grade')){
          this.userData.grade =localStorage.getItem('grade')
      }
      if(localStorage.getItem('image')){
          this.userData.image=localStorage.getItem('image')
      }
       if(localStorage.getItem('school')){
          this.userData.school =localStorage.getItem('school')
      }
        this.loginEvent.emit({action:'login', value:true});
  }

  public login(credentials){
    if(credentials instanceof Array){
      credentials = {
        username: credentials[0],
        password: credentials[1]
      }
    }
    return new Promise<any>((resolve, reject) => {
      this.authDB.login(credentials.username, credentials.password)
      .then(response => {
        console.log(response);
        LogginService._isLogged = false;

        this.authDB.getUser(credentials.username)
        .then(udata => {
          console.log(udata);
          LogginService._isLogged = true;
          LogginService.userData = new User();
          LogginService.userData.userName = credentials.username;
          LogginService.userData.fullName = udata.fullName;
          LogginService.userData.email = udata.email;
          LogginService.userData.school = udata.school;
          LogginService.userData.birthday = udata.birthday;
          LogginService.userData.grade = udata.grade;
          LogginService.userData.image = udata.image;
          console.log('Login',LogginService.userData);
          sessionStorage.setItem('_12', credentials.username);
          sessionStorage.setItem('_21', credentials.password);
          LogginService._isLoggedGuest=false;
          LogginService.loginEvent.emit({action:'login', value: true});
          resolve(200);
        })
        .catch(error => {
          console.log(error);
          reject(false);
        });
      })
      .catch(error => {
        if(error.status==404 || error.status==0 ){
               AlertService.info('දෝෂයකි', 'ඔබගේ අන්තර්ජාල සම්බන්ධතාව පරික්ෂා කරන්න.', [AlertService.BTN_OK]);
                  
        }else{
               AlertService.info('දෝෂයකි', 'ඔබගේ පරිශීලක නාමය හෝ මුර පදය වැරදි,  නැවත පරික්ෂා කරන්න.', [AlertService.BTN_OK]);          
          console.log(error);
          
        }
        reject(false);
      });
    });
    
    // , function (err, response) {
    //   if (err) {
    //     if (err.name === 'unauthorized') {
    //       // name or password incorrect
    //     } else {
    //       // cosmic rays, a meteor, etc.
    //     }
    //   }
    // });

    // let dbname = new PouchDB(AppDefaultsService.serverURL + 'dbusers');
    // return new Promise<any>((resolve, reject) => {
    //   dbname.get(credentials.username)
    //   .then((udata:any) => {
    //     LogginService._isLogged = false;
    //     if(udata === undefined){
    //       resolve(404);
    //     } else if (
    //       (
    //         udata.password === LogginService.makePasswordHash(credentials.username, credentials.password) ||
    //         udata.password === LogginService.oldPasswordHash(credentials.username, credentials.password)
    //       )
    //     ){
    //       LogginService._isLogged = true;
    //       LogginService.userData = new User();
    //       LogginService.userData.userName = udata._id;
    //       LogginService.userData.fullName = udata.fullName;
    //       LogginService.userData.email = udata.email;
    //       LogginService.userData.school = udata.school;
    //       LogginService.userData.birthday = udata.birthday;
    //       LogginService.userData.grade = udata.grade;
    //       LogginService.userData.image = udata.image;
    //       sessionStorage.setItem('_12', credentials.username);
    //       sessionStorage.setItem('_21', credentials.password);
    //       LogginService.loginEvent.emit({action:'login', value: true});
    //       resolve(200);
    //     }else{
    //       resolve(500);
    //     }
    //   })
    //   .catch(function (err) {
    //     console.log('Incorrect');
    //     LogginService._isLogged = false;
    //     resolve(404);
    //   });
    // });
  }

  // tslint:disable-next-line:member-ordering
  public registerUser(regData){

    const username = regData[0];
    let image = 'assets/profile/default_profile.png';
    if(regData.length == 8 ){
      image = regData[7];
    }
    const newuser = {
      fullName: regData[1],
      email: regData[2],
      school: regData[3],
      birthday: regData[4],
      grade: regData[5],
      image: image
    };

    return new Promise<any>((resolve, reject) => {
      this.authDB.signup(regData[0], regData[6], {
        metadata : newuser
      }).then(response => {
        console.log(response);
        console.log('Succesfully created user');
        AlertService.info('සාර්ථකයි', 
          'ඔබ සාර්ථකව ලියාපදිංචි වී ඇත. කරුණාකර පද්ධතිය වෙත පිවිසීමට ඔබේ පරිශීලක නම හා මුරපදය භාවිතා කරන්න.',
        [AlertService.BTN_OK]);

        // If guest user data is there, pushing those in to new user db
        //this.pushGuestToNewUser(username);

        LogginService.loginEvent.emit({action:'register', value: true});
        resolve(true);
      })
      .catch(response => {

         if(response.status==404 || response.status==0 ){
               AlertService.info('දෝෂයකි', 'ඔබගේ අන්තර්ජාල සම්බන්ධතාව පරික්ෂා කරන්න.', [AlertService.BTN_OK]);
                  
        }
        console.log(response);
        reject(false);
      });
    });

    // console.log('Your name is: ' + regData[0]);
    // let dbname = new PouchDB(LogginService.serverURL + LogginService.databaseName, {skip_setup: true});
    // console.log('New server is : ' + LogginService.serverURL + LogginService.databaseName);
    // return new Promise<any>((resolve, reject) => {
    //   this.validateUsername(regData[0]).then(data => {
    //     if(data){
    //       let newuser = {
    //         _id: regData[0],
    //         fullName: regData[1],
    //         email: regData[2],
    //         school: regData[3],
    //         birthday: regData[4],
    //         grade: regData[5],
    //         password: LogginService.makePasswordHash(regData[0].toString(), regData[6].toString()),
    //         image: ''
    //       }
    //       dbname.put(newuser).then(function (response) {
    //         // handle response
    //         console.log('Succesfully created user');
    //         AlertService.info('Success', 
    //           'You have registered successfully. Please use your credentials to login to the system.',
    //         [AlertService.BTN_OK]);

    //         // If guest user data is there, pushing those in to new user db
    //         this.pushGuestToNewUser(newuser._id);

    //         LogginService.loginEvent.emit({action:'register', value: true});


    //         resolve(true);
    //       }).catch(err => {
    //         console.log(err);
    //         AlertService.info('Unknown error', err);
    //         resolve(false);
    //       });
    //     }
    //     else{
    //       console.log('User already exist');
    //       AlertService.alert('User already exist', 'Please use another username.');
    //       resolve(false);
    //     }
    //   }).catch(r=>console.log(r));
    // });

  }

  public updateUserProfile(data:any){
    let progress = AlertService.showProgress();
    return new Promise<any>((resolve, reject) => {
      this.authDB.getUser(data.userName)
        .then((udata:any)=>{
            this.authDB.putUser(data.userName, {
                metadata : {
                fullName :data.fullName,
                school :  data.school,
                email : data.email,
                grade :data.grade,
                birthday : data.birthday,
                image : data.image
              }
            })
            .then((response:any)=>{
                LogginService.userData.birthday = data.birthday;
                LogginService.userData.email = data.email;
                LogginService.userData.fullName = data.fullName;
                LogginService.userData.grade = data.grade;
                LogginService.userData.image = data.image;
                LogginService.userData.school = data.school;
               
                if(data.password !== undefined) {
                  this.authDB.changePassword(data.userName, data.newPassword)
                  .then((response:any)=>{
                    console.log(response);
                    progress.close();
                    AlertService.info('සාර්ථකයි', 'ඔබගේ ප්‍රොෆයිල් එක සාර්ථකව යාවත්කාලීන කරන ලදි.', [AlertService.BTN_OK]);
                    resolve(true);
                    LogginService.loginEvent.emit({action:'profile_update', value: LogginService.userData});
                  })
                  .catch((err:any)=>{
                      resolve(false);
                      console.log(err);
                  });
                }else{
                   progress.close();
                  AlertService.info('සාර්ථකයි', 'ඔබගේ ප්‍රොෆයිල් එක සාර්ථකව යාවත්කාලීන කරන ලදි.', [AlertService.BTN_OK]);
                  resolve(true);
                  LogginService.loginEvent.emit({action:'profile_update', value: LogginService.userData});
                    
                }
            })
            .catch((err:any)=>{
              console.log(err);
              if(err.status==404){

              }else{
               
                AlertService.error('දෝෂයකි',err.toString());
                progress.close();
                resolve(false);
              }
                
            });

             
            
        // if  (data.password !== undefined && 
        //       (
        //         udata.password == LogginService.makePasswordHash(udata._id, data.password) ||
        //         udata.password == LogginService.oldPasswordHash(udata._id, data.password)
        //       ) 
        //     ) {
        //   udata.password = LogginService.makePasswordHash(udata._id, data.newPassword);
        // }
      })
      .catch(function (err) {
        console.log(err);
        if((err.status==404 || err.status==0) && LogginService._isLoggedGuest){

            localStorage.setItem('birthday' ,data.birthday);
            localStorage.setItem('email' ,data.email);
            localStorage.setItem('fullName' ,data.fullName);
            localStorage.setItem('grade' ,data.grade);
            localStorage.setItem('image' ,data.image);
            localStorage.setItem('school' ,data.school);
            LogginService.userData.birthday = data.birthday;
            LogginService.userData.email = data.email;
            LogginService.userData.fullName = data.fullName;
            LogginService.userData.grade = data.grade;
            LogginService.userData.image = data.image;
            LogginService.userData.school = data.school;
            LogginService.loginEvent.emit({action:'profile_update', value: LogginService.userData});
            progress.close();
          resolve(false);       
        }else{
          AlertService.error('දෝෂයකි', err.toString());
          progress.close();
          resolve(false);
        }
      });
    });
  }

  public validateUsername(uname){
    let dbname = new PouchDB(LogginService.serverURL + LogginService.databaseName, {skip_setup: true});
      return new Promise<any>((resolve, reject) => {
        dbname.allDocs().then(data=>{
        console.log(data);
        for (let i = 0; i < data.rows.length; i++) {
          console.log('Username is : ' + data.rows[i].id);
          if(data.rows[i].id === uname){
            console.log('Username already taken');
            resolve(false);
          }
        }
        resolve(true);
      });
    }).catch(r=>console.log(r));
  }

  public getUser(){
    return new Promise((resolve, reject) => {
      if (LogginService.userData == undefined){
        let l = setInterval(()=>{
          if (LogginService.userData !== undefined) {
            clearInterval(l);
            resolve(LogginService.userData);
          }
        }, 100);
      } else
        resolve(LogginService.userData);
    });
  }

  private pushGuestToNewUser(username){
    const guestdb = new PouchDB('user_guest', {skip_setup: true});
    const newUserdb = new PouchDB(LogginService.serverURL + 'user_'+username);
    guestdb.allDocs({include_docs: true})
    .then( ret => {
      newUserdb.put(ret.rows).then( r=>{
        guestdb.close();
        guestdb.destroy();
        newUserdb.close();
      }).catch(r=>console.log(r));
    })
    .catch(error => console.log(error) );
  }


  static oldPasswordHash(username, password){
    return Md5.hashStr(password);
  }

  static makePasswordHash(username:string, password:string){
    Md5.hashStr(password + username + '@123')
  }


}

export class User{
  userName: string;
  fullName: string;
  email: string;
  school: string;
  birthday: string;
  grade: string;
  image: string;
}