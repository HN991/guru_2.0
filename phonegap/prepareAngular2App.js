const fs = require('fs');
const execSync = require('child_process').execSync;

module.exports = function(context) {
    console.log('Building Angular 2 application into "./www" directory.');
    const basePath = context.opts.projectRoot;
    const baseWWW = basePath + '/www';

    console.log(execSync(
      "ng build --target=production --environment=prod --base-href=./ --output-path phonegap/www",
      {
        maxBuffer: 1024*1024,
        cwd: basePath + '/..'
      }).toString('utf8')
    );

    /* console.log("copying data assets");
    console.log(execSync("cp /home/dananjaya/projects/smart-book/assets/www/assets/data www/assets/ -r").toString('utf8')
    ); */

    console.log("copying res");
    console.log(execSync("cp res www/ -r").toString('utf8')
    );

};