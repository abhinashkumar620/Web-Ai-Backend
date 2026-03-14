import mongoose from "mongoose";

const Database = () => {
    mongoose.connect(process.env.MONGO_URL, {
        dbName: "AI_Website_Builder"
    }).then(() => console.log('Database is conected')).catch((err) => console.log(err))

}
 
export default Database