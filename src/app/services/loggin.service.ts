import { Injectable, EventEmitter } from '@angular/core';
import { AlertService } from './alert/alert.service';
import { Md5 } from 'ts-md5/dist/md5';
declare function require(a);

/* import * as PouchDB from 'pouchdb';
PouchDB.plugin(require('pouchdb-authentication'));
 */
import * as PouchDB from 'pouchdb';
const Pouch: PouchDB.Static = (PouchDB as any).default;
Pouch.plugin(require('pouchdb-authentication'));

import { MessageService } from './message.service';
import { Common } from './common';



@Injectable()
export class LogginService {
  public static usertoken = "";

  public static _isLogged = false;
  public static _isLoggedGuest = false;
  private static databaseName = 'dbusers';
  public static userData: User;
  private static instance: LogginService;
  public static redirectAfterLogin = 'home';
  public static loginEvent: EventEmitter<any> = new EventEmitter();
  public static EVENT_LOGIN = 'login';
  public static EVENT_LOGOUT = 'logout';

  private subscriptions = [];

  private authDB;

  // tslint:disable-next-line:member-ordering
  public static isLogged() {
    return LogginService._isLogged;
  }

  public static guruLogin(data:any = {}){
    LogginService._isLogged = true;
    LogginService.userData = new User();
    LogginService.userData.userName = "";
    LogginService.userData.fullName = "";
    LogginService.userData.email = "";
    LogginService.userData.school = "";
    LogginService.userData.birthday = "";
    LogginService.userData.grade = "";
    LogginService.userData.image = 'assets/profile/default_profile.png';
    
    LogginService.loginEvent.emit({action: LogginService.EVENT_LOGIN, value: true});
  }

  // tslint:disable-next-line:member-ordering
  public static loginAsGuest() {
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



      if (localStorage.getItem('birthday')) {
        this.userData.birthday = localStorage.getItem('birthday')
      }
      if (localStorage.getItem('email')) {
          this.userData.email = localStorage.getItem('email')
      }
      if (localStorage.getItem('fullName')) {
          this.userData.fullName =  localStorage.getItem('fullName');
      }
      if (localStorage.getItem('grade')) {
          this.userData.grade = localStorage.getItem('grade')
      }
      if (localStorage.getItem('image')) {
          this.userData.image = localStorage.getItem('image')
      }
       if (localStorage.getItem('school')) {
          this.userData.school = localStorage.getItem('school')
      }
      LogginService._isLoggedGuest = true;
      this.loginEvent.emit({action: LogginService.EVENT_LOGIN, value: true});
  }

  public static login_test(credentials) {
    if (credentials instanceof Array) {
      credentials = {
        username: credentials[0],
        password: credentials[1]
      }
    }
    const _authDB: any = new Pouch(Common.variables.dbUrl + '_users');
    return new Promise<any>((resolve, reject) => {
      _authDB.login(credentials.username, credentials.password)
      .then(response => {
        resolve(true);
      })
      .catch(error => reject(false));
    });
  }


  static oldPasswordHash(username, password) {
    return Md5.hashStr(password);
  }

  static makePasswordHash(username: string, password: string) {
    return Md5.hashStr(password + username + '@Df+mUGGu9cC-Vj6R')
  }

  constructor() {
    LogginService._isLogged = false;
    LogginService._isLoggedGuest = false;
    this.authDB = new Pouch(Common.variables.dbUrl + '_users') as any;
  }

  // public static softLogout(){
  //   LogginService._isLogged = false;
  // }

  public logout() {
    // LogginService._isLogged = false;
    sessionStorage.removeItem('_12');
    sessionStorage.removeItem('_21');
    this.authDB.logout(function(err, response) {
        if (err) {

        }
        console.log(response);
    });
    LogginService.loginEvent.emit({action: LogginService.EVENT_LOGOUT, value: true});
  }

  public checkExistingCredentials() {
    return new Promise<any>((resolve, reject) => {
      // load session data
      const u = sessionStorage.getItem('_12');
      if (u) {
        const p = sessionStorage.getItem('_21');
        this.login({username: u, password: p}).then(val => {
          resolve(val === 200);
        }).catch(() => reject(false));
      } else {
        reject(false);
      }
    });
  }

  private checkPsswd() {

  }

  public login(credentials) {
    if (credentials instanceof Array) {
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
          console.log('Login', LogginService.userData);
          sessionStorage.setItem('_12', credentials.username);
          sessionStorage.setItem('_21', credentials.password);
          LogginService._isLoggedGuest = false;
          LogginService.loginEvent.emit({action: LogginService.EVENT_LOGIN, value: true});
          resolve(200);
        })
        .catch(error => {
          console.log(error);
          reject(false);
        });
      })
      .catch(error => {
        AlertService.info(MessageService.get('error'),
          (error.status == 404 || error.status == 0 ) ?
            MessageService.get('check_internet_connection') :
            MessageService.get('check_username_or_password')
        , [AlertService.BTN_OK]);
        console.log(error);
        reject(false);
      });
    });
  }

  // tslint:disable-next-line:member-ordering
  public registerUser(regData) {

    const username = regData[0];
    let image = 'assets/profile/default_profile.png';
    if (regData.length == 8 ) {
      image = regData[7];
    }
    const newuser = {
      fullName: regData[1],
      email: regData[2],
      school: regData[3],
      birthday: regData[4],
      grade: regData[5],
      image: image,
      created: (new Date()).getTime(),
    };

    return new Promise<any>((resolve, reject) => {
      this.authDB.signup(regData[0], regData[6], {
        metadata : newuser
      }).then(response => {
        console.log(response);
        console.log('Succesfully created user');
        AlertService.info(MessageService.get('success'), MessageService.get('registration_success'), [AlertService.BTN_OK]);

        // If guest user data is there, pushing those in to new user db
        // this.pushGuestToNewUser(username);

        LogginService.loginEvent.emit({action: 'register', value: true});
        resolve(true);
      })
      .catch(response => {
        reject(response);
      });
    });
  }

  public updateUserProfile(data: any) {
    const progress = AlertService.showProgress();
    return new Promise<any>((resolve, reject) => {
      this.authDB.getUser(data.userName)
        .then((udata: any) => {
          this.authDB.putUser(data.userName, {
              metadata : {
              fullName : data.fullName,
              school :  data.school,
              email : data.email,
              grade : data.grade,
              birthday : data.birthday,
              image : data.image
            }
          })
          .then((response: any) => {
            LogginService.userData.birthday = data.birthday;
            LogginService.userData.email = data.email;
            LogginService.userData.fullName = data.fullName;
            LogginService.userData.grade = data.grade;
            LogginService.userData.image = data.image;
            LogginService.userData.school = data.school;
            if (data.password !== undefined) {
              this.authDB.changePassword(data.userName, data.newPassword)
              .then((response: any) => {
                console.log(response);
                progress.close();
                AlertService.info(MessageService.get('success'), MessageService.get('profile_update_succesful'), [AlertService.BTN_OK]);
                LogginService.loginEvent.emit({action: 'profile_update', value: LogginService.userData});
                resolve(true);
              })
              .catch((err: any) => {
                progress.close();
                resolve(false);
                console.log(err);
              });
            } else {
              progress.close();
              AlertService.info(MessageService.get('success'), MessageService.get('profile_update_succesful'), [AlertService.BTN_OK]);
              LogginService.loginEvent.emit({action: 'profile_update', value: LogginService.userData});
              resolve(true);
            }
          })
          .catch((err: any) => {
            console.log(err);
            if (err.status == 404) {
              progress.close();
            } else {
              AlertService.error(MessageService.get('error'), err.message);
              progress.close();
              resolve(false);
            }
          });
      })
      .catch(function (err) {
        console.log(err);
        if ((err.status == 404 || err.status == 0) && LogginService._isLoggedGuest) {

          localStorage.setItem('birthday' , data.birthday);
          localStorage.setItem('email' , data.email);
          localStorage.setItem('fullName' , data.fullName);
          localStorage.setItem('grade' , data.grade);
          localStorage.setItem('image' , data.image);
          localStorage.setItem('school' , data.school);
          LogginService.userData.birthday = data.birthday;
          LogginService.userData.email = data.email;
          LogginService.userData.fullName = data.fullName;
          LogginService.userData.grade = data.grade;
          LogginService.userData.image = data.image;
          LogginService.userData.school = data.school;
          LogginService.loginEvent.emit({action: 'profile_update', value: LogginService.userData});
          progress.close();
          resolve(false);
        } else {
          AlertService.error(MessageService.get('error'), err.message);
          progress.close();
          resolve(false);
        }
      });
    });
  }

  public validateUsername(uname) {
    const dbname = new Pouch(Common.variables.dbUrl + LogginService.databaseName, {skip_setup: true});
      return new Promise<any>((resolve, reject) => {
        dbname.allDocs().then(data => {
        console.log(data);
        for (let i = 0; i < data.rows.length; i++) {
          console.log('Username is : ' + data.rows[i].id);
          if (data.rows[i].id === uname) {
            console.log('Username already taken');
            resolve(false);
          }
        }
        resolve(true);
      });
    }).catch(r => console.log(r));
  }

  public getUser() {
    return new Promise((resolve, reject) => {
      if (LogginService.userData == undefined) {
        const l = setInterval(() => {
          if (LogginService.userData !== undefined) {
            clearInterval(l);
            resolve(LogginService.userData);
          }
        }, 100);
      } else {
        resolve(LogginService.userData);
      }
    });
  }

  private pushGuestToNewUser(username) {
    const guestdb = new Pouch('user_guest', {skip_setup: true});
    const newUserdb = new Pouch(Common.variables.dbUrl + 'user_' + username);
    guestdb.allDocs({include_docs: true})
    .then( ret => {
      newUserdb.put(ret.rows).then( r => {
        guestdb.close();
        guestdb.destroy();
        newUserdb.close();
      }).catch(r => console.log(r));
    })
    .catch(error => console.log(error) );
  }

}

export class User {
  userName: string = 'guest';
  fullName: string;
  email: string;
  school: string;
  birthday: string;
  grade: string;
  image: string;
}
