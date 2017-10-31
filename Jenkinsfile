pipeline {
  agent any

  environment {
    cmsg = sh(returnStdout: true, script: "git log -1").trim()
    result = ''
  }
 
  stages {
    stage('Install Dependencies') {
      steps {
        echo 'Install Dependencies...'
        sh 'npm install'
      }
    }
    stage('Build') {
      steps {
        echo 'Building...'
        slackSend(message: "STARTED: Job '${env.cmsg} [${env.GIT_COMMIT}]'", color: '#FFFF00')
        sh 'rm -rf /var/www/html/stb/*.* '
        result = sh(returnStdout: true, script: 'ng build --target=production --environment=prod --base-href=./ --no-progress')
        if( result.contains('ERROR')){
            slackSend(message: "FAILED: Job '${env.cmsg} [${env.GIT_COMMIT}]'", color: '#FF0000')
            currentBuild.result = 'FAILURE'
        }else{
            slackSend(message: "SUCCESS: Job '${env.cmsg} [${env.GIT_COMMIT}]'", color: '#00FF00')
            currentBuild.result = 'SUCCESS'
        }
      }
    }
    stage('Deploy') {
      steps {
        echo 'Deploying...'
        sh 'cp dist/* /var/www/html/stb/ -R'
        slackSend(message: "DEPLOYED: Job '${env.cmsg} [${env.GIT_COMMIT}]'", color: '#00FF00')
      }
    }
  }
}