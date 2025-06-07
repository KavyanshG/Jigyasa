const Applicant = require("../services/applicant.js")
const StatusCodes = require("http-status-codes")

const createApplicant = async function(req, res, next) {
    try {
        const applicantDoc = req.body

        const createdApplicant = await Applicant.createApplicant(applicantDoc)
        res.send(StatusCodes.OK).json({data: createApplicant})
    } catch (e) {
        throw new Error(e)
    }
}

module.exports = {
    createApplicant
}
