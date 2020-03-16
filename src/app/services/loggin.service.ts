import { Injectable, EventEmitter } from '@angular/core';
import { AlertService } from './alert/alert.service';
import { Md5 } from 'ts-md5/dist/md5';
declare function require(a);

/* import * as PouchDB from 'pouchdb';
PouchDB.plugin(require('pouchdb-authentication'));
 */
import * as PouchDB from 'pouchdb';
const Pouch: PouchDB.static = (PouchDB as any).default;
Pouch.plugin(require('pouchdb-authentication'));

import { MessageService } from './message.service';
import { Common } from './common';



@Injectable()
export class LogginService {
  public usertoken = "";

  public _isLogged = false;
  public _isLoggedGuest = false;
  private databaseName = 'dbusers';
  public userData: User;
  public redirectAfterLogin = 'home';
  public loginEvent: EventEmitter<any> = new EventEmitter();
  public EVENT_LOGIN = 'login';
  public EVENT_LOGOUT = 'logout';

  private subscriptions = [];

  private authDB;

  constructor(
    private alertService: AlertService,
  ) {
    this.authDB = new Pouch(Common.variables.dbUrl + '_users') as any;
  }

  // tslint:disable-next-line:member-ordering
  public isLogged() {
    return this._isLogged;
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
        this._isLogged = false;

        this.authDB.getUser(credentials.username)
        .then(udata => {
          console.log(udata);
          this._isLogged = true;
          this.userData = new User();
          this.userData.userName = credentials.username;
          this.userData.fullName = udata.fullName;
          this.userData.email = udata.email;
          this.userData.school = udata.school;
          this.userData.birthday = udata.birthday;
          this.userData.grade = udata.grade;
          this.userData.image = udata.image;
          console.log('Login', this.userData);
          sessionStorage.setItem('_12', credentials.username);
          sessionStorage.setItem('_21', credentials.password);
          this._isLoggedGuest = false;
          this.loginEvent.emit({action: this.EVENT_LOGIN, value: true});
          resolve(200);
        })
        .catch(error => {
          console.log(error);
          reject(false);
        });
      })
      .catch(error => {
        this.alertService.info(MessageService.get('error'),
          (error.status == 404 || error.status == 0 ) ?
            MessageService.get('check_internet_connection') :
            MessageService.get('check_username_or_password')
        , [this.alertService.BTN_OK]);
        console.log(error);
        reject(false);
      });
    });
  }


  public guruLogin(data:any = {}, redirect_url:any = false){
    this._isLogged = true;
    this.userData = new User();
    this.userData.userName = "";
    this.userData.fullName = "";
    this.userData.email = "";
    this.userData.school = "";
    this.userData.birthday = "";
    this.userData.grade = "";
    this.userData.image = 'assets/profile/default_profile.png';
    
    this.loginEvent.emit({action: this.EVENT_LOGIN, value: true, redirect: redirect_url});
  }

  // tslint:disable-next-line:member-ordering
  public loginAsGuest() {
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
      this._isLoggedGuest = true;
      this.loginEvent.emit({action: this.EVENT_LOGIN, value: true});
  }

  public login_test(credentials) {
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

  oldPasswordHash(username, password) {
    return Md5.hashStr(password);
  }

  makePasswordHash(username: string, password: string) {
    return Md5.hashStr(password + username + '@Df+mUGGu9cC-Vj6R')
  }

  public logout() {
    sessionStorage.removeItem('_12');
    sessionStorage.removeItem('_21');
    this.authDB.logout(function(err, response) {
        if (err) {

        }
        console.log(response);
    });
    this.loginEvent.emit({action: this.EVENT_LOGOUT, value: true});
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
        this.alertService.info(MessageService.get('success'), MessageService.get('registration_success'), [this.alertService.BTN_OK]);

        // If guest user data is there, pushing those in to new user db
        // this.pushGuestToNewUser(username);

        this.loginEvent.emit({action: 'register', value: true});
        resolve(true);
      })
      .catch(response => {
        reject(response);
      });
    });
  }

  public updateUserProfile(data: any) {
    const progress = this.alertService.showProgress();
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
            this.userData.birthday = data.birthday;
            this.userData.email = data.email;
            this.userData.fullName = data.fullName;
            this.userData.grade = data.grade;
            this.userData.image = data.image;
            this.userData.school = data.school;
            if (data.password !== undefined) {
              this.authDB.changePassword(data.userName, data.newPassword)
              .then((response: any) => {
                console.log(response);
                progress.close();
                this.alertService.info(MessageService.get('success'), MessageService.get('profile_update_succesful'), [this.alertService.BTN_OK]);
                this.loginEvent.emit({action: 'profile_update', value: this.userData});
                resolve(true);
              })
              .catch((err: any) => {
                progress.close();
                resolve(false);
                console.log(err);
              });
            } else {
              progress.close();
              this.alertService.info(MessageService.get('success'), MessageService.get('profile_update_succesful'), [this.alertService.BTN_OK]);
              this.loginEvent.emit({action: 'profile_update', value: this.userData});
              resolve(true);
            }
          })
          .catch((err: any) => {
            console.log(err);
            if (err.status == 404) {
              progress.close();
            } else {
              this.alertService.error(MessageService.get('error'), err.message);
              progress.close();
              resolve(false);
            }
          });
      })
      .catch(function (err) {
        console.log(err);
        if ((err.status == 404 || err.status == 0) && this._isLoggedGuest) {

          localStorage.setItem('birthday' , data.birthday);
          localStorage.setItem('email' , data.email);
          localStorage.setItem('fullName' , data.fullName);
          localStorage.setItem('grade' , data.grade);
          localStorage.setItem('image' , data.image);
          localStorage.setItem('school' , data.school);
          this.userData.birthday = data.birthday;
          this.userData.email = data.email;
          this.userData.fullName = data.fullName;
          this.userData.grade = data.grade;
          this.userData.image = data.image;
          this.userData.school = data.school;
          this.loginEvent.emit({action: 'profile_update', value: this.userData});
          progress.close();
          resolve(false);
        } else {
          this.alertService.error(MessageService.get('error'), err.message);
          progress.close();
          resolve(false);
        }
      });
    });
  }

  public validateUsername(uname) {
    const dbname = new Pouch(Common.variables.dbUrl + this.databaseName, {skip_setup: true});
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
      if (this.userData == undefined) {
        const l = setInterval(() => {
          if (this.userData !== undefined) {
            clearInterval(l);
            resolve(this.userData);
          }
        }, 100);
      } else {
        resolve(this.userData);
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
