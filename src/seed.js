import mongoose from 'mongoose'
import 'dotenv/config'
import connectDB from './db/db.js'
import User from  './models/User.js'
import {user} from './fake-data.js'

async function seed(){
    
    await connectDB()
    await User.deleteMany({})
    await User.insertMany(user)

    console.log("Database seeded successfully");
    
    await mongoose.disconnect()
}
seed().catch(error=>{
    console.log(error);
    process.exit(1);
})
  