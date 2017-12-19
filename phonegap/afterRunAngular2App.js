const fs = require('fs');
const execSync = require('child_process').execSync;

module.exports = function(context) {
    //console.log("copying data assets");
    /* console.log(execSync("zip -ur phonegap/platforms/android/build/outputs/apk/android-debug.apk assets", 
        { cwd: '../'})
        .toString('utf8')); */
    
    //jarsigner -verbose -sigalg SHA1withRSA -digestalg SHA1 -keystore ~/.android/debug.keystore platforms/android/build/outputs/apk/android-debug.apk androiddebugkey -keypass android -storepass android -tsa http://sha256timestamp.ws.symantec.com/sha256/timestamp
    //console.log("Signing");
    /* console.log(execSync("jarsigner "+
        "-verbose -sigalg SHA1withRSA -digestalg SHA1 "+
        "-keystore ~/.android/debug.keystore "+
        "platforms/android/build/outputs/apk/android-debug.apk "+
        "androiddebugkey -keypass android -storepass android "+
        "-tsa http://sha256timestamp.ws.symantec.com/sha256/timestamp")
        .toString('utf8')); */
    
};