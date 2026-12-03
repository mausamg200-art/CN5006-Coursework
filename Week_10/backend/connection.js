import mongoose from 'mongoose'; 

console.log(` Mongoose installed version: ${mongoose.version}`); 
const MONG_URI = process.env.MONG_URI || 'mongodb+srv://mausamg200_db_user:admin@cluster0.jy5ivco.mongodb.net/';

async function connectDB() { 
  try { 
    await mongoose.connect(MONG_URI); 
    console.log(' Connection successful to ${MONG_URI}'); 
    console.log('Current Mongoose version: ${mongoose.version}'); 
  } catch (error) { 
    console.error(' Error occurred: ${error.message}'); 
    process.exit(1); 
  } 
} 
// Optional: Handle connection events 
mongoose.connection.on('disconnected', () => { 
  console.log(' MongoDB disconnected'); 
}); 
mongoose.connection.on('error', (err) => { 
  console.error('MongoDB error: ${err}'); 
}); 
// Graceful shutdown 
process.on('SIGINT', async () => { 
  await mongoose.connection.close(); 
  console.log('MongoDB connection closed due to app termination'); 
  process.exit(0); 
}); 
 
export default connectDB