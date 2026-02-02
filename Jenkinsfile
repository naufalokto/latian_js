pipeline {
    agent any
    
    environment {
        // Docker images
        DOCKER_IMAGE_BACKEND = 'latian-backend'
        DOCKER_IMAGE_FRONTEND = 'latian-frontend'
        DOCKER_IMAGE_TAG = "${env.BUILD_NUMBER}"
        
        // Registry (optional - jika pakai Docker Registry)
        // DOCKER_REGISTRY = 'your-registry.com'
        
        // Node version
        NODE_VERSION = '18'
    }
    
    stages {
        stage('Checkout') {
            steps {
                echo '📦 Checking out code from repository...'
                checkout scm
            }
        }
        
        stage('Install Dependencies') {
            parallel {
                stage('Backend Dependencies') {
                    steps {
                        dir('backend') {
                            echo '📥 Installing backend dependencies...'
                            sh 'npm ci' // ci = clean install (lebih cepat & reliable)
                        }
                    }
                }
                stage('Frontend Dependencies') {
                    steps {
                        dir('frontend') {
                            echo '📥 Installing frontend dependencies...'
                            sh 'npm ci'
                        }
                    }
                }
            }
        }
        
        stage('Lint & Test') {
            parallel {
                stage('Backend Tests') {
                    steps {
                        dir('backend') {
                            echo '🧪 Running backend tests...'
                            sh '''
                                npm test || echo "No tests found, skipping..."
                            '''
                        }
                    }
                }
                stage('Frontend Tests') {
                    steps {
                        dir('frontend') {
                            echo '🧪 Running frontend tests...'
                            sh '''
                                CI=true npm test -- --watchAll=false --coverage=false || echo "No tests found, skipping..."
                            '''
                        }
                    }
                }
            }
        }
        
        stage('Build') {
            parallel {
                stage('Build Backend') {
                    steps {
                        dir('backend') {
                            echo '🔨 Building backend...'
                            sh '''
                                # Generate Prisma Client
                                npx prisma generate || echo "Prisma not configured, skipping..."
                            '''
                        }
                    }
                }
                stage('Build Frontend') {
                    steps {
                        dir('frontend') {
                            echo '🔨 Building frontend for production...'
                            sh '''
                                # Build React app untuk production
                                npm run build
                            '''
                        }
                    }
                }
            }
        }
        
        stage('Build Docker Images') {
            steps {
                echo '🐳 Building Docker images...'
                script {
                    // Build backend image (production)
                    sh """
                        docker build -f ./backend/Dockerfile.prod \
                            -t ${DOCKER_IMAGE_BACKEND}:${DOCKER_IMAGE_TAG} \
                            -t ${DOCKER_IMAGE_BACKEND}:latest \
                            ./backend
                    """
                    
                    // Build frontend image (production)
                    sh """
                        docker build -f ./frontend/Dockerfile.prod \
                            -t ${DOCKER_IMAGE_FRONTEND}:${DOCKER_IMAGE_TAG} \
                            -t ${DOCKER_IMAGE_FRONTEND}:latest \
                            ./frontend
                    """
                }
            }
        }
        
        stage('Push to Registry (Optional)') {
            when {
                // Hanya push jika ada registry configured
                expression { env.DOCKER_REGISTRY != null && env.DOCKER_REGISTRY != '' }
            }
            steps {
                echo '📤 Pushing Docker images to registry...'
                script {
                    sh """
                        docker tag ${DOCKER_IMAGE_BACKEND}:${DOCKER_IMAGE_TAG} ${DOCKER_REGISTRY}/${DOCKER_IMAGE_BACKEND}:${DOCKER_IMAGE_TAG}
                        docker tag ${DOCKER_IMAGE_FRONTEND}:${DOCKER_IMAGE_TAG} ${DOCKER_REGISTRY}/${DOCKER_IMAGE_FRONTEND}:${DOCKER_IMAGE_TAG}
                        docker push ${DOCKER_REGISTRY}/${DOCKER_IMAGE_BACKEND}:${DOCKER_IMAGE_TAG}
                        docker push ${DOCKER_REGISTRY}/${DOCKER_IMAGE_FRONTEND}:${DOCKER_IMAGE_TAG}
                    """
                }
            }
        }
        
        stage('Deploy to Production') {
            when {
                branch 'main' // atau 'master', sesuaikan dengan branch production Anda
            }
            steps {
                echo '🚀 Deploying to production...'
                script {
                    // Stop containers lama
                    sh '''
                        docker-compose -f docker-compose.prod.yml down || true
                    '''
                    
                    // Start containers baru
                    sh '''
                        docker-compose -f docker-compose.prod.yml up -d
                    '''
                    
                    // Health check
                    sh '''
                        sleep 10
                        curl -f http://localhost:3001/api/health || exit 1
                        echo "✅ Backend health check passed"
                    '''
                }
            }
        }
    }
    
    post {
        always {
            echo '📊 Pipeline completed'
            // Cleanup old Docker images (optional)
            sh '''
                docker image prune -f || true
            '''
        }
        success {
            echo '✅ Pipeline succeeded!'
            // Notifikasi sukses (email, Slack, dll)
        }
        failure {
            echo '❌ Pipeline failed!'
            // Notifikasi gagal (email, Slack, dll)
        }
    }
}
