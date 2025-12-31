require('dotenv').config();
const mongoose = require('mongoose');

async function testConnection() {
  try {
    const uri = process.env.MONGODB_URI;
    
    if (!uri) {
      console.error('❌ MONGODB_URI is not set in .env file');
      process.exit(1);
    }
    
    // Show connection string (masked password)
    const maskedUri = uri.replace(/:[^:@]+@/, ':****@');
    console.log('Testing MongoDB connection...');
    console.log('Connection string:', maskedUri);
    console.log('');
    
    // Test connection with detailed options
    console.log('Attempting to connect...');
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 15000, // 15 seconds
      socketTimeoutMS: 45000,
    });
    
    console.log('✅ Successfully connected to MongoDB!');
    console.log(`   Host: ${conn.connection.host}`);
    console.log(`   Database: ${conn.connection.name}`);
    console.log(`   Ready State: ${conn.connection.readyState}`);
    
    // Test a simple query
    const collections = await conn.connection.db.listCollections().toArray();
    console.log(`\n✅ Database has ${collections.length} collection(s)`);
    
    await mongoose.disconnect();
    console.log('\n✅ Connection test completed successfully!');
    process.exit(0);
    
  } catch (error) {
    console.error('\n❌ Connection failed!');
    console.error('Error:', error.message);
    console.error('');
    
    if (error.message.includes('authentication failed') || error.message.includes('bad auth')) {
      console.error('🔍 Authentication issue detected.');
      console.error('   Your password might need URL encoding if it contains special characters.');
      console.error('   Special characters that need encoding:');
      console.error('   @ = %40, # = %23, $ = %24, % = %25, & = %26, + = %2B, / = %2F, : = %3A, = = %3D, ? = %3F');
      console.error('');
      console.error('   Try URL encoding your password in the connection string.');
    } else if (error.message.includes('whitelist') || error.message.includes('IP')) {
      console.error('🔍 IP Whitelist issue detected.');
      console.error('   1. Make sure 0.0.0.0/0 is added in MongoDB Atlas Network Access');
      console.error('   2. Wait 1-2 minutes after adding IP for changes to propagate');
      console.error('   3. Try clicking "Add Current IP Address" instead');
    } else if (error.message.includes('ENOTFOUND') || error.message.includes('getaddrinfo')) {
      console.error('🔍 DNS/Network issue detected.');
      console.error('   Check your internet connection and cluster address.');
    }
    
    process.exit(1);
  }
}

testConnection();

