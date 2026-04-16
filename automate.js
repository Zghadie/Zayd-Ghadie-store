const { exec } = require("child_process");

exec("npm test", (error, stdout, stderr) => {
  if (error) {
    console.error("Error:", stderr || error.message);
    return;
  }

  console.log(stdout);
});