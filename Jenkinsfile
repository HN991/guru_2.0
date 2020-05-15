pipeline {
  agent any

  environment {
    cmsg = sh(returnStdout: true, script: "git log -1 --pretty=%B").trim()
    result = ''
  }
 
  stages {
    stage('Check Build') {
      when {
          expression {
            return (cmsg.contains('skip_ci') || cmsg.contains('skip ci'))
          }
      }
      steps {
        error("Specified to Skip CI")
      }
    }
    stage('Install Dependencies') {
      when {
          expression {
            return !(cmsg.contains('skip_ci') || cmsg.contains('skip ci'))
          }
      }
      steps {
        echo 'Install Dependencies...'
        sh 'npm i'
        sh 'npm i @angular/cdk@2.0.0-beta.8 @angular/material@2.0.0-beta.8 @covalent/core@1.0.0-beta.5-1 @covalent/highlight@1.0.0-beta.6 ajv@^5.0.0 ng2-img-max@2.1.5'
        sh 'npm i --save-dev @angular/cli@^1.7.4'
        sh 'rm node_modules/@angular/cli/node_modules/webpack/ -rf'
      }
    }
    stage('Build') {
      steps {
        echo 'Building...'
        slackSend(message: "STARTED: Job '${env.cmsg} [${env.GIT_COMMIT}]'", color: '#FFFF00')
        sh 'ng build --prod --target=production --base-href=./ --no-progress'
        //sh 'ng build --i18n-file=lang/si.xtb --i18n-format=xtb --locale si --env=si --aot=true --target=production --base-href=./ --no-progress'
        slackSend(message: "SUCCESS: Job 'https://headstartlk.atlassian.net/browse/${env.cmsg} [${env.GIT_COMMIT}]'", color: '#00FF00')
      }
    }
    stage('Deploy') {
      steps {
        echo 'Deploying...'
        sh 'rm -rf /var/www/html/stb/*.* '        
        sh 'cp dist/* /var/www/html/stb/ -R'
        slackSend(message: "DEPLOYED: Job 'https://headstartlk.atlassian.net/browse/${env.cmsg} [${env.GIT_COMMIT}]'", color: '#00FF00')
      }
    }
  }
}