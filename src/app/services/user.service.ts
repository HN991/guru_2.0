import { Injectable, Inject } from '@angular/core';
import { LOCAL_STORAGE, StorageService } from 'ngx-webstorage-service';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(@Inject(LOCAL_STORAGE) private storage: StorageService) {}

  public get_settings(key){
    return this.storage.get(key) || false;
  }

  public set_settings(key, value){
    this.storage.set(key, value);
  }

  public remove_settings(key){
    this.storage.remove(key);
  }
}
