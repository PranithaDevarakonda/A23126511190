const axios = require("axios");
require("dotenv").config();

const headers = {
  Authorization: `Bearer ${process.env.TOKEN}`
};

async function getDepots() {
  const response = await axios.get(
    `${process.env.BASE_URL}/depots`,
    { headers }
  );

  return response.data;
}

async function getVehicles() {
  const response = await axios.get(
    `${process.env.BASE_URL}/vehicles`,
    { headers }
  );

  return response.data;
}

module.exports = {
  getDepots,
  getVehicles
};