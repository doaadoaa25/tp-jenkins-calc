pipeline {
    agent any
    tools {
        nodejs 'nodejs' 
    }
    stages {
        stage('Installation') {
            steps {
                bat 'npm install'
            }
        }
        stage('Test') { // NOUVELLE ÉTAPE
            steps {
                bat 'npm test'
            }
        }
        stage('Build') {
            steps {
                echo 'Construction terminee avec succes !'
            }
        }
    }
}