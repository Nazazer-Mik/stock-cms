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
        stage('Build fontend') {
            steps {
                echo "Building and publishing frontend Docker image..."
                sh "cd server"
                sh "docker build -f client/Dockerfile.prod -t nazazer/stock-erp-frontend ."
            }
        }
        stage("Login to Dockerhub") {
            steps {
                echo "Logging in to Dockerhub..."
                sh 'echo $DOCKERHUB_CREDENTIALS_PSW | docker login -u $DOCKERHUB_CREDENTIALS_USR --password-stdin'
            }
        }
        stage("Push frontend to Dockerhub") {
            steps {
                sh "docker push nazazer/stock-erp-frontend"
                echo "Pushed successfully"
            }
        }
        stage('Build backend') {
            steps {
                echo "Building and publishing backend Docker image..."
                sh "cd server"
                sh "docker build -f server/Dockerfile.prod -t nazazer/stock-erp-backend ."
            }
        }
        stage("Push backend to Dockerhub") {
            steps {
                sh "docker push nazazer/stock-erp-backend"
                echo "Pushed successfully"
            }
        }
    }
    post {
        always {
            sh 'docker logout'
        }
  }
}
