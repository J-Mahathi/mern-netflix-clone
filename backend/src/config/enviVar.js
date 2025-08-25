const dotenv = require("dotenv")

dotenv.config({ path: '../.env' });

const ENVI_VARS={
    MONGO_URI: process.env.MONGO_URI,
    JWT_SECRET: process.env.JWT_SECRET,
    NODE_ENV: process.env.NODE_ENV,
    TMDB_API_KEY: process.env.TMDB_API_KEY,
}


module.exports = {ENVI_VARS}