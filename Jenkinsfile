pipeline {
    agent any

    tools {
        nodejs 'Node20' // Doit correspondre au NOM que tu as donné dans Jenkins > Tools
    }

    stages {
        stage('Installation') {
            steps {
                sh 'npm install' // Pour Windows, on utilisera 'bat' plus tard si sh ne marche pas
            }
        }
        stage('Build') {
            steps {
                echo 'Construction de l application...'
            }
        }
    }
}