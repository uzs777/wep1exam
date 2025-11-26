import { connect } from "mongoose";
import { config } from "dotenv";
config();

export async function connnet_db() {
    try {
        await connect(String(process.env.MONGO_URI))
        console.log("ulandi");
    } catch (error) {
        console.log(error);
    }
}
