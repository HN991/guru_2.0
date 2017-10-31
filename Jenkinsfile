pipeline {

    agent { 
        node { label 'Angular2' } 
    },

    stages {
        stage('Install Dependencies') {
            steps {
                echo 'Install Dependencies...'
                npm install
            }
        }
        stage('Build') {
            steps {
                echo 'Building...'
                ng build --target=production --environment=prod --base-href=./
            }
        }
        stage('Deploy') {
            steps {
                echo 'Deploying...'
                cp . "/var/www/html/stb/" -R
            }
        }
    }
}