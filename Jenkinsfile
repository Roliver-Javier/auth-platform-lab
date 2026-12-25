pipeline {
    agent any

    options {
        skipDefaultCheckout(true)
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build Context') {
            steps {
                echo "Branch: ${env.BRANCH_NAME}"
                echo "Pull Request: ${env.CHANGE_ID ?: "N/A"}"
                echo "Target: ${env.CHANGE_TARGET ?: "N/A"}"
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

        stage('Validate') {
            steps {
                sh 'test -s README.md'
                echo 'Validation completed successfully!'
            }
        }

        stage('Deployment Preview') {
            when {
                branch 'main'
            }
            steps {
                echo 'Deployment allowed from main branch'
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