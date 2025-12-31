const fs = require('fs');
const path = require('path');

// MongoDB connection details
const MONGODB_USERNAME = 'buzzboard_db_user';
const MONGODB_PASSWORD = '7dn7mbx2d1LMWbDm';
const MONGODB_CLUSTER = 'buzzboard123.mw82qck.mongodb.net';
const DATABASE_NAME = 'buzzboard'; // Change this if you want a different database name
const APP_NAME = 'Buzzboard123';

// Construct the connection string
const MONGODB_URI = `mongodb+srv://${MONGODB_USERNAME}:${MONGODB_PASSWORD}@${MONGODB_CLUSTER}/${DATABASE_NAME}?retryWrites=true&w=majority&appName=${APP_NAME}`;

// Generate JWT secret (random 64 character string)
const generateJWTSecret = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
  let secret = '';
  for (let i = 0; i < 64; i++) {
    secret += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return secret;
};

// .env file content
const envContent = `MONGODB_URI=${MONGODB_URI}
JWT_SECRET=${generateJWTSecret()}
PORT=3000
`;

const envPath = path.join(__dirname, '.env');

try {
  // Check if .env already exists
  if (fs.existsSync(envPath)) {
    console.log('⚠️  .env file already exists!');
    console.log('   Backing up to .env.backup...');
    fs.copyFileSync(envPath, path.join(__dirname, '.env.backup'));
  }
  
  // Write .env file
  fs.writeFileSync(envPath, envContent, 'utf8');
  
  console.log('✅ .env file created successfully!');
  console.log('');
  console.log('Configuration:');
  console.log(`   MongoDB URI: mongodb+srv://${MONGODB_USERNAME}:****@${MONGODB_CLUSTER}/${DATABASE_NAME}`);
  console.log(`   Database: ${DATABASE_NAME}`);
  console.log(`   Port: 3000`);
  console.log('');
  console.log('⚠️  Important: Make sure your IP is whitelisted in MongoDB Atlas!');
  console.log('   Go to: https://cloud.mongodb.com → Network Access → Add IP Address');
  console.log('   Add: 0.0.0.0/0 (for development) or your current IP');
  console.log('');
  console.log('✅ You can now start the server with: npm start');
  
} catch (error) {
  console.error('❌ Error creating .env file:', error.message);
  console.error('');
  console.error('Please create the .env file manually with this content:');
  console.error('');
  console.error('--- .env file content ---');
  console.error(envContent);
  console.error('--- end of .env file ---');
  process.exit(1);
}

