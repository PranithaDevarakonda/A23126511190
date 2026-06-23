console.log("TEST FILE RUNNING");

const Log = require("./logger");

async function test() {
  console.log("INSIDE TEST");

  const response = await Log(
    "backend",
    "info",
    "service",
    "Application started successfully"
  );

  console.log("RESPONSE:", response);
}

test();