pipeline {

    agent { 
        node { label 'Angular2' } 
    }
    stages {
        stage('Install Dependencies') {
            steps {
                echo 'Install Dependencies...'
                sh "npm install"
            }
        }
        stage('Build') {
            steps {
                echo 'Building...'
                sh "ng build --target=production --environment=prod --base-href=./"
            }
        }
        stage('Deploy') {
            steps {
                echo 'Deploying...'
                sh "cp . /var/www/html/stb/ -R"
            }
        }
    }
}