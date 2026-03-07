pipeline {
    agent any

    tools {
        nodejs 'nodejs' // <--- C'est le nom exact que tu as mis dans ta capture
    }

    stages {
        stage('Installation') {
            steps {
                // Important : on utilise 'bat' car tu es sous Windows
                bat 'npm install'
            }
        }
        stage('Build') {
            steps {
                echo 'Construction terminee avec succes !'
            }
        }
    }
}