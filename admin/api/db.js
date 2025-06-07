const mongoose = require("mongoose")
const dotenv = require("dotenv")

dotenv.config()

module.exports = {
    connectToDatabase : async function ()  {
        try {
            await mongoose.connect(process.env.ATLASDB_URL)
            console.log("Connected to database successfully")
        }
        catch (error) {
            console.log(error)
        }
    }
}
