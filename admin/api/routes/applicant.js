const express = require("express")
const { createApplicant, getAllApplicants, getApplicantByEmail } = require("../controller/applicant.js")

const ApplicantRoutes = express()

ApplicantRoutes.get('/all', getAllApplicants)
ApplicantRoutes.get('/', getApplicantByEmail)
ApplicantRoutes.post('/create', createApplicant)

module.exports = {
    ApplicantRoutes
}
