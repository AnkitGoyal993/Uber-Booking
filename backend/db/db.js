import mongoose from 'mongoose'

export const connectDB = async() => {
    await mongoose.connect("mongodb+srv://Ankit:Ankit2005@ankit.yo4dk.mongodb.net/uber")
        .then(()=> console.log("!! Database connected"))
        .catch(() => console.log("Database not connected"))
}