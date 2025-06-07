const express = require("express")
const { createApplicant } = require("../controller/applicant.js")

const ApplicantRoutes = express()

ApplicantRoutes.post('/create', createApplicant)

module.exports = {
    ApplicantRoutes
}
