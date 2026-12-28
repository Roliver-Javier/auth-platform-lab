pipeline {
    agent any

    environment {
        TF_IN_AUTOMATION = 'true'
        TF_VAR_aws_endpoint = 'http://floci:4566'
        AWS_ACCESS_KEY_ID = 'test'
        AWS_SECRET_ACCESS_KEY = 'test'
        AWS_DEFAULT_REGION = 'us-east-1'
    }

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
        stage('Validate Branch Policy') {
            when {
                changeRequest()
            }
            steps {
                script {
                    if (env.CHANGE_TARGET == 'main' &&
                        (env.CHANGE_BRANCH != 'staging' ||
                        env.CHANGE_FORK)) {
                        error('Only staging can be merged into main')
                    }

                    echo 'Branch policy validation passed'
                }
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
        stage('Terraform Init'){
            steps {
                dir('infrastructure/terraform'){
                     sh '''
                        terraform init \
                        -input=false \
                        -backend-config=backend.jenkins.hcl
                    '''
                }
            }

        }
        stage('Terraform Validate') {
            steps {
                dir('infrastructure/terraform') {
                    sh 'terraform validate'
                }
            }
        }
        stage('Terraform Plan') {
            steps {
                dir('infrastructure/terraform') {
                    sh '''
                        terraform plan \
                        -input=false \
                        -lock-timeout=60s \
                        -out=tfplan

                    '''
                }
            }
        }
        stage('Terraform Apply') {
            when {
                branch 'main'
            }
            steps {
                dir('infrastructure/terraform') {
                    sh 'terraform apply -input=false -lock-timeout=60s tfplan'
                }
            }
        }
        stage('Deploy Frontend') {
            when {
                branch 'main'
            }
            steps {
                script {
                    def bucketName = ''

                    dir('infrastructure/terraform') {
                        bucketName = sh(
                            script: 'terraform output -raw frontend_bucket_name',
                            returnStdout: true
                        ).trim()
                    }

                    echo "Deploying frontend to: ${bucketName}"

                    dir('applications/login-host') {
                        sh """
                            aws --endpoint-url=http://floci:4566 \
                            s3 sync dist/ s3://${bucketName}/
                        """
                    }
                }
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