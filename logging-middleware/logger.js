require("dotenv").config({
  path: "../.env"
});
const axios = require("axios");

const LOG_API = process.env.LOG_API;
const TOKEN = process.env.TOKEN;


async function Log(stack, level, packageName, message) {
  try {
    console.log("Sending Request...");
    const response = await axios.post(
      LOG_API,
      {
        stack,
        level,
        package: packageName,
        message
      },
      {
       headers: {
  Authorization: TOKEN,
  "Content-Type": "application/json"
}
      }
    );

    return response.data;
  } catch (error) {
  console.error("Logging Failed");

  if (error.response) {
    console.log("Status:", error.response.status);
    console.log("Data:", error.response.data);
  } else {
    console.log(error.message);
  }
}
  }


module.exports = Log;