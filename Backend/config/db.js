import mongoose from "mongoose";

const connectDB = async()=>{
    try {
        await mongoose.connect(process.env.DATABASE_URL);
        console.log("Database connected to Server...")
    } catch (error) {
    console.error(error)
    }
}

export default connectDB