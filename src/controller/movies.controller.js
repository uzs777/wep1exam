import Movies from "../model/movies.model.js"
import { successRes } from "../util/success_Res.js";
import { errorRes } from "../util/error_Res.js";
import { ApiError } from "../util/apiError.js"

class moviesController {
    async create(req, res) {
        try {
            const movi = await Movies.create(req.body);
            return successRes(res, movi)
        } catch (error) {
            errorRes(res, error)
        }
    }
    async findAll(req, res) {
        try {
            const movi = await Movies.find()
            return successRes(res, movi)
        } catch (error) {
            errorRes(res, error)
        }
    }

    async findById(req, res) {
        try {
            const movi = await Movies.findById(req.params.id);
            if (!movi) {
                throw new ApiError("not fount", 404)
            }
            return successRes(res, movi)
        } catch (error) {
            errorRes(res, error)
        }
    }
    async update(req, res) {
        try {
            const movi = await Movies.findById(req.params.id);
            if (!movi) {
                throw new ApiError("not fount", 404)
            }
            const Newmovi = await Movies.findByIdAndUpdate(req.params.id, req.body, { new: true });
            return successRes(res, Newmovi)
        } catch (error) {
            errorRes(res, error)
        }
    }
    async delate(req, res) {
        try {
            const movi = await Movies.findById(req.params.id);
            console.log(movi);
            if (!movi) {
                return res.stasut(404).json({
                    message: "not fount"
                })
            }
            const delMovi = await Movies.findByIdAndDelete(req.params.id)
            return successRes(res, delMovi)
        } catch (error) {
            errorRes(res, error)
        }
    }
}

export default new moviesController()