const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("AngelOne Webhook Running");
});

app.post("/webhook", async (req, res) => {

    console.log("Webhook Received:");

    console.log(req.body);

    res.json({
        status: "success"
    });

});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Server Started on Port", PORT);
});