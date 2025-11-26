pipeline {
    agent { 
        node {
            label 'docker-agent'
            }
      }
    stages {
        stage('Build backend') {
            steps {
                echo "Building and publishing Docker image..."
                sh "cd server"
                sh "docker build -f server/Dockerfile.prod -t nazazer/stock-erp-backend ."
                sh "docker push nazazer/stock-erp-backend"
            }
        }
    }
}
