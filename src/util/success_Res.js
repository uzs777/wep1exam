export function successRes(res, data, satatusCode = 200) {
    return res.status(satatusCode).send({
        message: "success",
        data: data
    })
}