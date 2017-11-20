export class Common{
  public static arrayRealLength(array:Array<any>){
    return array.filter(function(value) { return value !== undefined && value !== null }).length;
  }

  public static isFileExist(http, file){
    return new Promise<any>((resolve, reject)=>{
      http.get(file).toPromise().then(r=>resolve(true)).catch(e=> {
        console.log(e);
        reject(e);
      });
    });
  }

}