const express = require("express")
const { connectToDatabase } = require("./db.js")

const app = express()

const PORT = 4000
connectToDatabase()

app.get("/", (req, res) => {
    res.send("Working backend")
})

app.listen(PORT)
