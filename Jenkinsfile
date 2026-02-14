pipeline {
    agent any

    triggers {
         cron('H 1 * * *') // Runs nightly at 1:30 AM
    } 

    stages {

        stage('Checkout Code') {
            steps {
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t playwright-docker .'
            }
        }

        stage('Run Tests') {
            steps {
                sh 'docker run --rm playwright-docker'
            }
        }
    }

    post {
        always {
            echo 'Pipeline finished'
        }
    }
}