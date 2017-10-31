pipeline {
  agent any
  stages {
    stage('Install Dependencies') {
      steps {
        echo 'Install Dependencies...'
        slackSend(message: "STARTED: Job '${env.GIT_COMMIT} [${env.BUILD_NUMBER}]' (${env.BUILD_URL})", color: '#FFFF00')
        sh 'npm install'
      }
    }
    stage('Build') {
      steps {
        echo 'Building...'
        sh 'ng build --target=production --environment=prod --base-href=./'
      }
    }
    stage('Deploy') {
      steps {
        echo 'Deploying...'
        sh 'rm -rf /var/www/html/stb/*.* && cp dist/* /var/www/html/stb/ -R'
      }
    }
  }
}