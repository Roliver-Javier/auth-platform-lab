pipeline {
    agent any

    options {
        skipDefaultCheckout(true)
        skipStagesAfterUnstable()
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

        stage('Install Dependencies') {
            steps {
                dir('applications/login-host') {
                    sh 'npm ci'
                }
            }
        }

        stage('Lint') {
            steps {
                dir('applications/login-host') {
                    sh 'npm run lint'
                }
            }
        }

        stage('Unit Tests') {
            steps {
                dir('applications/login-host') {
                    sh 'rm -rf reports'
                    sh 'mkdir -p reports'
                    sh 'npm run test:ci'
                }
            }

            post {
                always {
                    junit 'applications/login-host/reports/junit.xml'
                }
            }
        }

        stage('Build') {
            steps {
                dir('applications/login-host') {
                    sh 'npm run build'
                }
            }
        }

        stage('Archive Artifacts') {
            steps {
                archiveArtifacts(
                    artifacts: 'applications/login-host/dist/**',
                    fingerprint: true
                )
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