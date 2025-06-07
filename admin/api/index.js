const express = require("express")
const { connectToDatabase } = require("./db.js")
const { ApplicantRoutes } = require("./routes/applicant.js")

const app = express()

const PORT = 4000
connectToDatabase()

app.use(express.json())
app.use('/applicant', ApplicantRoutes)

app.get("/", (req, res) => {
    res.send("Working backend")
})

app.listen(PORT)
