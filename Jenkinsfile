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
        script {
          currentBuild.result = 'ABORTED'
        }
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
        sh 'npm install'
      }
    }
    stage('Build') {
      steps {
        echo 'Building...'
        slackSend(message: "STARTED: Job '${env.cmsg} [${env.GIT_COMMIT}]'", color: '#FFFF00')
        sh 'rm -rf /var/www/html/stb/*.* '
        sh 'ng build --target=production --environment=prod --base-href=./ --no-progress'
        
        slackSend(message: "SUCCESS: Job 'https://headstartlk.atlassian.net/browse/${env.cmsg} [${env.GIT_COMMIT}]'", color: '#00FF00')
      }
    }
    stage('Deploy') {
      steps {
        echo 'Deploying...'
        sh 'cp dist/* /var/www/html/stb/ -R'
        slackSend(message: "DEPLOYED: Job 'https://headstartlk.atlassian.net/browse/${env.cmsg} [${env.GIT_COMMIT}]'", color: '#00FF00')
      }
    }
  }
}