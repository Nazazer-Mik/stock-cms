pipeline {
    agent { 
        node {
            label 'docker-agent-takeavote'
            }
      }
    stages {
        stage('Install Dependencies') {
            steps {
                echo "Installing dependencies..."
                nodejs(nodeJSInstallationName: 'Default-NodeJS', configId: '312ea7dd-228d-409e-bb73-96a484c7256d') {
                    sh '''
                    cd ./client
                    npm install
                    '''
                }
            }
        }
        stage('Build') {
            steps {
                echo "Building..."
                nodejs(nodeJSInstallationName: 'Default-NodeJS', configId: '312ea7dd-228d-409e-bb73-96a484c7256d') {
                    sh '''
                    cd ./client
                    npm run build
                    '''
                }
            }
        }
        stage('Test') {
            steps {
                echo "Testing... (No tests yet)"
            }
        }
        stage('Deliver Client') {
            steps {
                echo "Moving static client files to the local folder..."
                sh "rm -rf /static-output/stock-cms-client/*"
                sh "pwd"
                sh "ls -l"
                sh "cp -r /client/dist/* /static-output/stock-cms-client/"
            }
        }
        stage('Deliver Server & DB') {
            steps {
                echo 'Docker Composing server, db and pgadmin...'
                sh "docker compose -f compose.prod.yml down"
                sh "docker image rm backend-1"
                sh "docker compose -f compose.prod.yml up -d --build"
            }
        }
    }
}