// Simple test script to verify the BuzzBoard setup
const express = require('express');
const mongoose = require('mongoose');

console.log('🧪 Testing BuzzBoard Setup...\n');

// Test 1: Check if all required dependencies are installed
console.log('1. Checking dependencies...');
try {
    require('express');
    require('mongoose');
    require('bcryptjs');
    require('jsonwebtoken');
    require('cors');
    require('dotenv');
    console.log('   ✅ All dependencies are installed');
} catch (error) {
    console.log('   ❌ Missing dependencies:', error.message);
    process.exit(1);
}

// Test 2: Check if environment variables are set
console.log('\n2. Checking environment variables...');
require('dotenv').config();

const requiredEnvVars = ['MONGODB_URI', 'JWT_SECRET'];
let envVarsOk = true;

requiredEnvVars.forEach(varName => {
    if (process.env[varName]) {
        console.log(`   ✅ ${varName} is set`);
    } else {
        console.log(`   ❌ ${varName} is not set`);
        envVarsOk = false;
    }
});

if (!envVarsOk) {
    console.log('\n   Please create a .env file with the required variables.');
    console.log('   Copy .env.example to .env and update the values.');
    process.exit(1);
}

// Test 3: Test MongoDB connection
console.log('\n3. Testing MongoDB connection...');
        if (!process.env.MONGODB_URI) {
            console.log('   ❌ MONGODB_URI is not set. Please configure your MongoDB Atlas URI in the .env file.');
            process.exit(1);
        }
        mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('   ✅ MongoDB connection successful');
        
        // Test 4: Test basic server setup
        console.log('\n4. Testing server setup...');
        const app = express();
        
        // Test middleware
        app.use(express.json());
        app.use(express.urlencoded({ extended: true }));
        
        // Test basic route
        app.get('/test', (req, res) => {
            res.json({ message: 'Server is working!' });
        });
        
        console.log('   ✅ Express server setup successful');
        
        // Test 5: Test file structure
        console.log('\n5. Checking file structure...');
        const fs = require('fs');
        const path = require('path');
        
        const requiredFiles = [
            'server/server.js',
            'server/config/db.js',
            'server/models/User.js',
            'server/models/Article.js',
            'server/models/Comment.js',
            'server/models/Like.js',
            'server/routes/auth.js',
            'server/routes/articles.js',
            'server/routes/users.js',
            'server/routes/chatbot.js',
            'server/middleware/auth.js',
            'public/index.html',
            'public/article.html',
            'public/editor.html',
            'public/profile.html',
            'public/login.html',
            'public/css/main.css',
            'public/css/editor.css',
            'public/css/chatbot.css',
            'public/css/auth.css',
            'public/js/main.js',
            'public/js/auth.js',
            'public/js/home.js',
            'public/js/article.js',
            'public/js/editor.js',
            'public/js/profile.js',
            'public/js/chatbot.js',
            'package.json'
        ];
        
        let filesOk = true;
        requiredFiles.forEach(file => {
            if (fs.existsSync(file)) {
                console.log(`   ✅ ${file}`);
            } else {
                console.log(`   ❌ ${file} - Missing`);
                filesOk = false;
            }
        });
        
        if (filesOk) {
            console.log('\n🎉 All tests passed! Your Medium clone is ready to run.');
            console.log('\nTo start the application:');
            console.log('   npm start');
            console.log('\nTo start in development mode:');
            console.log('   npm run dev');
            console.log('\nThen open your browser to: http://localhost:3000');
        } else {
            console.log('\n❌ Some files are missing. Please check the file structure.');
        }
        
        // Close MongoDB connection
        mongoose.connection.close();
        
    })
    .catch(error => {
        console.log('   ❌ MongoDB connection failed:', error.message);
        console.log('\n   Please make sure MongoDB is running and the connection string is correct.');
        process.exit(1);
    });
