const express = require("express");
const axios = require("axios");
const validator = require("validator");

const parseHTML = require("../utils/parser");

const router = express.Router();

router.post("/audit", async (req, res) => {

    const { url } = req.body;

    if (!url || !validator.isURL(url)) {
        return res.status(400).json({
            error: "Please enter a valid URL."
        });
    }

    try {

        const start = Date.now();

        const response = await axios.get(url, {
            timeout: 8000
        });

        const end = Date.now();

        if (
            !response.headers["content-type"]?.includes("text/html")
        ) {
            return res.status(400).json({
                error: "URL does not point to an HTML page."
            });
        }

        const parsed = parseHTML(response.data);

        res.json({
            status: response.status,
            responseTime: end - start,
            ...parsed
        });

    } catch (err) {

        if (err.code === "ECONNABORTED") {
            return res.status(408).json({
                error: "The website took too long to respond."
            });
        }

        res.status(500).json({
            error: "Unable to audit website."
        });
    }

});

module.exports = router;