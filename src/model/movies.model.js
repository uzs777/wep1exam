import { Schema, model } from "mongoose";

const moviesSchema = new Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    language: { type: String, required: true },
    genre: { type: String, required: true }
}, {
    versionKey: false,
    timestamps: true
})

export default model("movi", moviesSchema);