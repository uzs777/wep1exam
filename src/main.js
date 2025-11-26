import express from "express";
import { config } from "dotenv"
import { connnet_db } from "./config/db.js"
import movies from "./router/movies.route.js";
config()

const app = express()
const PORT = Number(process.env.PORT)

app.use(express.json())
await connnet_db()
app.use("/movi", movies)

app.listen(PORT, () => {
    console.log("server started on port", PORT)
})