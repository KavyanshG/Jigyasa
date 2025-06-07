const { StatusCodes } = require("http-status-codes")
const { createResource } = require("../services/resource.js")

const addResourceToItem = async function (req, res, next) {
    try {
        const resourceData = req.body.resourceData
        const resource = await createResource(resourceData)

        const item = await addResourceToItem(req.body.item, resource._id)
        res.status(StatusCodes.OK).json({item: item})
    } catch (e) {
        console.log(e)
    }
}
