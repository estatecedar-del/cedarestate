import { MongoClient } from 'mongodb';
import bcrypt from 'bcryptjs';

async function createAdmin() {
  const uri = 'mongodb://localhost:27017';
  const client = new MongoClient(uri);
  
  try {
    await client.connect();
    const db = client.db('realestate');
    const users = db.collection('users');
    
    const existing = await users.findOne({ email: 'admin@realestate.com' });
    if (existing) {
      console.log('Admin user already exists!');
      return;
    }
    
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('Admin123!', salt);
    
    await users.insertOne({
      email: 'admin@realestate.com',
      password: hashedPassword,
      role: 'admin',
      name: 'Admin',
      createdAt: new Date(),
      updatedAt: new Date()
    });
    
    console.log('✅ Admin user created successfully!');
    console.log('Email: admin@realestate.com');
    console.log('Password: Admin123!');
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await client.close();
  }
}

createAdmin();