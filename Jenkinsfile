pipeline {
    agent any

    options {
        skipDefaultCheckout(true)
    }

    triggers {
        pollSCM('* * * * *')
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }
        stage('Environment Check') {
            steps {
                sh 'node --version'
                sh 'npm --version'
                sh 'terraform --version'
                sh 'aws --version'
            }
        }

        stage('AWS Connectivity') {
            steps {
                sh '''
                    aws --endpoint-url=http://floci:4566 s3 ls
                '''
            }
        }

        stage('Verify') {
            steps {
                echo 'Auth Platform CI/CD Lab'

                sh 'pwd'
                sh 'ls -la'
                sh 'git log -1 --oneline'
            }
        }
    }

    post {
        success {
            echo 'Pipeline completed successfully!'
        }

        failure {
            echo 'Pipeline failed!'
        }
    }
}