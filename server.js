const express = require("express");
const cors = require("cors");
const amqp = require("amqplib");
const { v4: uuid } = require("uuid");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

let connection = null;
let channel = null;

app.post("/api/connect", async (req, res) => {
    try {
        const {
            host,
            port,
            username,
            password,
            virtualHost,
            exchangeName,
            exchangeType,
            durable
        } = req.body;

        const url =
            `amqp://${username}:${password}@${host}:${port}${virtualHost}`;

        connection = await amqp.connect(url);

        connection.on("close", () => {
            console.log("RabbitMQ connection closed");
        });

        channel = await connection.createChannel();

        await channel.assertExchange(
            exchangeName,
            exchangeType,
            { durable }
        );

        res.json({
            success: true,
            message: "Connected successfully"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

app.post("/api/disconnect", async (req, res) => {
    try {

        if (channel) {
            await channel.close();
            channel = null;
        }

        if (connection) {
            await connection.close();
            connection = null;
        }

        res.json({
            success: true,
            message: "Disconnected"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

app.post("/api/publish", async (req, res) => {
    try {

        if (!channel) {
            return res.status(400).json({
                success: false,
                message: "RabbitMQ not connected"
            });
        }

        const {
            exchangeName,
            routingKey,
            eventType,
            source,
            correlationId,
            payload,
            headers
        } = req.body;

        const event = {
            eventId: uuid(),
            eventType,
            timestamp: new Date().toISOString(),
            source,
            correlationId,
            payload
        };

        channel.publish(
            exchangeName,
            routingKey,
            Buffer.from(JSON.stringify(event)),
            {
                persistent: true,
                contentType: "application/json",
                messageId: uuid(),
                correlationId,
                headers
            }
        );

        res.json({
            success: true,
            message: "Event published",
            event
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

app.listen(8765, () => {
    console.log("Server running on http://localhost:8765");
});