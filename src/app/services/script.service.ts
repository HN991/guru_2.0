import {Injectable} from '@angular/core';
import { HttpClient } from '@angular/common/http';

declare var document: any;

@Injectable()
export class Script {
    constructor(private http: HttpClient) {}

    removeReference(filename, filetype= 'js') {
        const targetelement = (filetype == 'js') ? 'script' : (filetype == 'css') ? 'link' : 'none'; // determine element type to create nodelist from
        const targetattr = (filetype == 'js') ? 'src' : (filetype == 'css') ? 'href' : 'none'; // determine corresponding attribute to test for
        const allsuspects = document.getElementsByTagName(targetelement);
        for (let i = allsuspects.length; i >= 0; i--) { // search backwards within nodelist for matching elements to remove
        if (allsuspects[i] && allsuspects[i].getAttribute(targetattr) != null && allsuspects[i].getAttribute(targetattr).indexOf(filename) != -1) {
        if (allsuspects[i].parentNode) { allsuspects[i].parentNode.removeChild(allsuspects[i]); }
        } // remove element by calling parentNode.removeChild()
        }
    }
    removeScript(name: string) {
        const elem = document.getElementById(name);
        if (elem && elem.parentNode) { elem.parentNode.removeChild(elem); }
    }
    loadScriptInject(src: string, id: string) {
        return new Promise((resolve, reject) => {
            // load script
            const script = document.createElement('script');
            script.type = 'text/javascript';
            script.id  = id;
            script.src = src;
            if (script.readyState) {  // IE
                script.onreadystatechange = () => {
                    if (script.readyState === 'loaded' || script.readyState === 'complete') {
                        script.onreadystatechange = null;
                        resolve({script: name, loaded: true, status: 'Loaded'});
                    } else {
                        reject({script: name, loaded: false, status: 'Loaded'});
                    }
                };
            } else {  // Others
                script.onload = () => {
                    resolve({script: name, loaded: true, status: 'Loaded'});
                };
                script.onerror = () => {
                    reject({script: name, loaded: false, status: 'Loaded'});
                }
            }
            document.getElementsByTagName('scriptloader')[0].innerHTML = '';
            document.getElementsByTagName('scriptloader')[0].appendChild(script);
        });
    }

}
