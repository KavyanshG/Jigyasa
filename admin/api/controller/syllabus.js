const { StatusCodes } = require("http-status-codes")
const { createItem } = require("../services/item.js")

const addItemsToSyllabus = async function (req, res, next) {
    try {
        const itemDoc = req.body.item
        const item = await createItem(itemDoc)

        await addItemsToSyllabus(item._id)
        res.status(StatusCodes.OK).json({ok: "ok"})
    } catch (e) {
        console.log(e)
    }
}

module.exports = {
    addItemsToSyllabus
}
