import {Injectable} from "@angular/core";
import { Headers, Http } from '@angular/http';

declare var document: any;

@Injectable()
export class Script {
    constructor(private http:Http) {}

    removeScript(name: string) {
        let elem=document.getElementById(name);
        elem.parentNode.removeChild(elem);
    }
    loadScriptInject(src: string, id: string) {
        return new Promise((resolve, reject) => {
            //load script
            let script = document.createElement('script');
            script.type = 'text/javascript';
            script.id  = id;
            script.src = src;
            if (script.readyState) {  //IE
                script.onreadystatechange = () => {
                    if (script.readyState === "loaded" || script.readyState === "complete") {
                        script.onreadystatechange = null;
                        resolve({script: name, loaded: true, status: 'Loaded'});
                    }
                };
            } else {  //Others
                script.onload = () => {
                    resolve({script: name, loaded: true, status: 'Loaded'});
                };
            }
            script.onerror = (error: any) => resolve({script: name, loaded: false, status: 'Loaded'});
            document.getElementsByTagName('head')[0].appendChild(script);
        });
    }

}