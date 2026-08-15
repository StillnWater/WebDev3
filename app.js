// console.log("Hello, World!");

// const cities = require("./data/mydata.js");
// console.log(cities);

// const chalk= require("chalk");
// console.log(chalk.blue("Hello, World!"));

// import chalk from "chalk";
// console.log(chalk.blue("Hello, World!"));

// const os = require("os");
// const userinfo = os.userInfo();
// const platform = os.platform();
// const architecture = os.arch();
// const uptime = os.uptime();
// console.log(userinfo);
// console.log(platform);
// console.log(architecture);
// console.log(uptime);

// const fs= require("fs");
// fs.writeFileSync("data/data.txt", "Hello, World!");

// const path = require("path");
// const filePath = path.join(__dirname, "data", "data.txt");
// console.log(filePath);

// const process= require("process");
// console.log(process.argv[2]);

require("dotenv").config();
console.log(process.env.PORT);


const http = require("http");
let games = require("./data/games");

const server = http.createServer((req, res) => {
  // res.setHeader("Content-Type", "application/json");

  console.log(req, req.method, req.url);
  if (req.method === "POST" && req.url === "/") {
    const newId = games.length + 1;
    const newItem = { id: newId, name: `Test ${newId}`, price: 1000 * newId };
    games.push(newItem);
    console.log("Updated games array:", games);
    return res.end(JSON.stringify(newItem));
  }
});

server.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});

console.log("Initial games:", games);