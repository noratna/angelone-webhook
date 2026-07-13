const { SmartAPI } = require("smartapi-javascript");
const { authenticator } = require("otplib");
// const { generate } = require("otplib");

const smartApi = new SmartAPI({
  api_key: process.env.ANGEL_API_KEY,
});

async function login() {
  try {
    const totp = authenticator.generate(process.env.ANGEL_TOTP_SECRET);
    // const totp = generate(process.env.ANGEL_TOTP_SECRET);

    console.log("Generated TOTP:", totp);

    const data = await smartApi.generateSession(
      process.env.ANGEL_CLIENT_ID,
      process.env.ANGEL_PIN,
      totp
    );

    console.log("================================");
    console.log("LOGIN SUCCESS");
    console.log(data);
    console.log("================================");
  } catch (err) {
    console.error("LOGIN FAILED");
    console.error(err);
  }
}

module.exports = {
  login,
};