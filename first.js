// server.js

const http = require("http");
const fs = require("fs");
const os = require("os");

const PORT = 3000;
const LOG_FILE = "visitors.log";
const BACKUP_FILE = "backup.log";






function sendJSON(res, statusCode, data) {
    res.writeHead(statusCode, { "Content-Type": "application/json" });
    res.end(JSON.stringify(data, null, 2));
}




function sendText(res, statusCode, data) {
    res.writeHead(statusCode, { "Content-Type": "text/plain" });
    res.end(data);
}




const server = http.createServer((req, res) => {
    const { method, url } = req;

    
    if (method === "GET" && url === "/updateUser") {
        const timestamp = new Date().toISOString() + "\n";

        fs.appendFile(LOG_FILE, timestamp, (err) => {
            if (err) {
                return sendJSON(res, 500, { error: "Failed to write log" });
            }
            sendJSON(res, 200, { message: "Visitor logged", time: timestamp });
        });
    }




    
    else if (method === "GET" && url === "/savelog") {
        fs.readFile(LOG_FILE, "utf-8", (err, data) => {
            if (err) {
                return sendJSON(res, 500, { error: "Failed to read log" });
            }
            sendText(res, 200, data);
        });
    }

    




    else if (method === "POST" && url === "/backup") {
        fs.readFile(LOG_FILE, "utf-8", (err, data) => {
            if (err) {
                return sendJSON(res, 500, { error: "Failed to read log" });
            }

            fs.writeFile(BACKUP_FILE, data, (err) => {
                if (err) {
                    return sendJSON(res, 500, { error: "Backup failed" });
                }
                sendJSON(res, 200, { message: "Backup created successfully" });
            });
        });
    }

    



    else if (method === "GET" && url === "/clearlog") {
        fs.writeFile(LOG_FILE, "", (err) => {
            if (err) {
                return sendJSON(res, 500, { error: "Failed to clear log" });
            }
            sendJSON(res, 200, { message: "Log cleared" });
        });
    }

    




    else if (method === "GET" && url === "/serverinfo") {
        const info = {
            hostname: os.hostname(),
            platform: os.platform(),
            architecture: os.arch(),
            cpuCores: os.cpus().length,
            totalMemory: os.totalmem(),
            freeMemory: os.freemem(),
            uptime: os.uptime()
        };

        sendJSON(res, 200, info);
    }

    


    else {
        sendJSON(res, 404, { error: "Route not found" });
    }
});

 



server.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});







































































