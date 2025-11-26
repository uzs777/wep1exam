export function errorRes(res, error) {
    const error_message = error.message || "internal error"
    const error_status = error.status || 501
    return res.status(error_status).send({
        message: error_message
    })
}