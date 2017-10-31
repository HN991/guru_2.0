pipeline {
  agent any
  stages {
    stage('Install Dependencies') {
      steps {
        echo 'Install Dependencies...'
        sh 'npm install'
        slackSend(message: 'STARTED: Job \'${env.JOB_NAME} [${env.BUILD_NUMBER}]\' (${env.BUILD_URL})"', botUser: true, color: '#FFFF00', channel: 'jenkins', baseUrl: 'https://innolablk.slack.com/services/hooks/jenkins-ci/', token: 'PTc7Kobt2nZ54Ri06e1M8xmc')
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
        sh '''rm -rf /var/www/html/stb/*.*
cp dist/* /var/www/html/stb/ -R'''
      }
    }
  }
}