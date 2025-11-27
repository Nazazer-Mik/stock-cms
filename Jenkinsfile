pipeline {
    agent { 
        node {
            label 'docker-agent'
            }
      }
    environment {
        DOCKERHUB_CREDENTIALS = credentials('nazazer-dockerhub')
    }
    stages {
        stage('Build backend') {
            steps {
                echo "Building and publishing Docker image..."
                sh "cd server"
                sh "docker build -f server/Dockerfile.prod -t nazazer/stock-erp-backend ."
            }
        }
        stage("Login to Dockerhub") {
            steps {
                sh 'echo $DOCKERHUB_CREDENTIALS_PSW | docker login -u $DOCKERHUB_CREDENTIALS_USR --password-stdin'
            }
        }
        stage("Push to Dockerhub") {
            steps {
                sh "docker push nazazer/stock-erp-backend"
            }
        }
    }
}
