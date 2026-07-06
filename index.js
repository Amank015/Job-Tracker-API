const fs = require("fs");
const path = require("path");

const filepath = path.join(__dirname, "data.json");

//Read the data
// Sync (simple, blocks the main thread)
//const data = fs.readFileSync(filepath,"utf-8")
//console.log(data);

//Async (preferred in real apps)
/*const data = fs.readFile(filepath,"utf-8",(err,data)=>{
     if(err) throw err;
     console.log(JSON.parse(data));
     
})
*/

// Write the data
/*
const newData = {
  "applications": [
    {
      "id": 1,
      "company": "Google",
      "role": "SWE",
      "status": "applied",
      "appliedDate": "2026-06-01"
    },
    {
      "id": 2,
      "company": "Atlassian",
      "role": "Frontend Developer",
      "status": "applied",
      "appliedDate": "2026-06-29"
    },
    {
      "id": 3,
      "company": "Zepto",
      "role": "Backend Developer",
      "status": "applied",
      "appliedDate": "2026-06-29"
    }
  ]
}

fs.writeFile(filepath,JSON.stringify(newData,null,2),(err)=>{
    if(err) throw err
    console.log("Async write complete");
    
})*/

//create the server
/*
const http = require("http");

const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/") {
    // Plain text response: we set the content type and just write a string.
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Welcome to the Job Tracker API");
  } else if (req.method === "GET" && req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "ok" }));
  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Not found");
  }
});
server.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});*/
