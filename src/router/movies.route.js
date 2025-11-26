import { Router } from "express";
import movies from "../controller/movies.controller.js";

const route = Router();

route
    .post("/", movies.create)
    .get("/", movies.findAll)
    .get("/:id", movies.findById)
    .patch("/:id", movies.update)
    .delete("/:id", movies.delate)

export default route