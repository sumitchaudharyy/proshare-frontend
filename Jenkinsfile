node {

    stage('Checkout') {
        echo 'Checking out frontend code'
        checkout scm
    }

    stage('Environment Check') {
        nodejs(nodeJSInstallationName: 'NodeJS') {
            sh 'node --version'
            sh 'npm --version'
        }
    }

    stage('Install Dependencies') {
        nodejs(nodeJSInstallationName: 'NodeJS') {
            sh 'npm ci'
        }
    }

    stage('Build') {
        nodejs(nodeJSInstallationName: 'NodeJS') {
            sh 'npm run build'
        }
    }

    stage('Archive Artifacts') {
        archiveArtifacts artifacts: 'dist/**',
                         fingerprint: true
    }

    echo 'Frontend CI Pipeline Completed Successfully!'
}