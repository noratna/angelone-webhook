const pino = require("pino");

const transport =
  process.env.NODE_ENV === "development"
    ? {
        transport: {
          target: "pino-pretty",
          options: {
            colorize: true,
            translateTime: "SYS:standard",
            ignore: "pid,hostname"
          }
        }
      }
    : {};

const logger = pino({
  level: process.env.LOG_LEVEL || "info",
  ...transport
});

module.exports = logger;