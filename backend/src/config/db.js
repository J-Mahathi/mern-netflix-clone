const { default: mongoose } = require("mongoose")
const { ENVI_VARS }=require("./enviVar.js");

const connectDB = async () => {
    try{
        const connection = await mongoose.connect(ENVI_VARS.MONGO_URI)
        console.log("MONGODB connected: " + connection.connection.host )
    } catch(error){
        // 1 means there was an error, 0 means success
        console.log("error connecting to mongodb " + error)
        process.exit(1);
    }
}

module.exports = {connectDB}