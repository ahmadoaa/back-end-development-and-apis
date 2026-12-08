import http from 'http';
import fs from 'fs';
import { WebSocketServer } from 'ws';

const PORT = 3001;

const server = http.createServer((req, res) => {
    const files = {
        "/": {
            path: "./public/index.html",
            contentType: "text/html"
        },
        "/index.html": {
            path: "./public/index.html",
            contentType: "text/html"
        },
        "/script.js": {
            path: "./public/script.js",
            contentType: "text/javascript",
        },
    };
    const file = files[req.url];

    if (!file) {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("Not found");
        return;
    }

    fs.readFile(file.path, (err, data) => {
        if (err) {
            res.writeHead(500);
            res.end("Error loading page");
            return;
        }
        res.writeHead(200, { "Content-Type": file.contentType });
        res.end(data);
    });
});

const wss = new WebSocketServer({ server });

wss.on("connection", (socket, req) => {
    console.log("Client connected");

    const username = new URL(req.url, "http://localhost").searchParams.get(
        "username",
    );
    wss.clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
            client.send(JSON.stringify({
                "type": "system",
                "text": username + " joined"
            }));
        }
    });

    /*
    const interval = setInterval(() => {
        socket.send(JSON.stringify(getMetrics()));
    }, 1000);
    */
/*
    socket.on("message", (data) => {
        console.log("Received:", data.toString());

        wss.clients.forEach((client) => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(JSON.stringify({
                    "type": "chat",
                    username,
                    data
                }));
            }
        });
    });*/

    socket.on('message', (data, isBinary) => {
        let receivedMsg = data.toString();
        console.log("Received:", receivedMsg);
        console.log(typeof receivedMsg);
        let outMsg = JSON.parse(receivedMsg);
        outMsg.type = "chat";

        wss.clients.forEach((client) =>{
            if (client.readyState === WebSocket.OPEN) {                
                client.send(JSON.stringify(outMsg));
            }
        });
    });

    socket.on("close", () => {
        console.log("Client disconnected");
        wss.clients.forEach((client) => {
            if (client != socket && client.readyState === WebSocket.OPEN) {                
                client.send(JSON.stringify({
                    "type": "system",
                    "text": username + " left"
                }));
            }
        });
    });

    socket.on("error", (err) => {
        console.error("Socket error:", err);
    });
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});