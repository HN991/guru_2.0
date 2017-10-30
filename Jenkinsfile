pipeline {

    agent { 
        node { label 'Angular2' } 
    },

    stages {
        stage('Build') {
            steps {
                npm install
                ng build
            }
        }
    }
}