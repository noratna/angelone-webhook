const express = require("express");
const helmet = require("helmet");
const cors = require("cors");

const config = require("./config");
const logger = require("./services/logger.service");


const app = express();

const smartApiService = require("./services/smartapi.service");

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "AngelOne Trading Bot Running"
    });
});

app.post("/webhook", (req, res) => {

    logger.info({ body: req.body }, "Webhook Received");

    console.log(req.body);

    return res.status(200).json({
        success: true
    });

});
app.listen(config.app.port, async () => {

    logger.info("===================================");
    logger.info("Production Trading Bot Started");
    logger.info({ env: config.app.env }, "Environment");
    logger.info({ port: config.app.port }, "Listening");
    logger.info("===================================");

    await smartApiService.login();

});

process.on("uncaughtException", (err) => {
  logger.fatal(err, "Uncaught Exception");
  process.exit(1);
});

process.on("unhandledRejection", (reason) => {
  logger.fatal(reason, "Unhandled Promise Rejection");
  process.exit(1);
});

