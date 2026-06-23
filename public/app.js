
const connectBtn = document.getElementById("connectBtn");
const disconnectBtn = document.getElementById("disconnectBtn");
const connectionCard = document.getElementById("connectionCard");
const status = document.getElementById("status");


function log(message, success = true) {

    const logs = document.getElementById("logs");

    const div = document.createElement("div");

    div.className = success
        ? "log-success"
        : "log-error";

    div.innerHTML =
        `[${new Date().toLocaleTimeString()}] ${message}`;

    logs.appendChild(div);

    logs.scrollTop = logs.scrollHeight;
}



function addPayloadField() {
    const container = document.getElementById("payloadFields");

    const row = document.createElement("div");

    row.className = "row";

    row.innerHTML = `
        <input class="payload-key" placeholder="Key">
        <input class="payload-value" placeholder="Value">
    `;

    container.appendChild(row);
}

function addHeaderField() {
    const container = document.getElementById("headerFields");

    const row = document.createElement("div");

    row.className = "row";

    row.innerHTML = `
        <input class="header-key" placeholder="Key">
        <input class="header-value" placeholder="Value">
    `;

    container.appendChild(row);
}

async function connectRabbit() {

    connectBtn.disabled = true;

    try {

        const response = await fetch("/api/connect", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                host: host.value,
                port: port.value,
                username: username.value,
                password: password.value,
                virtualHost: vhost.value,
                exchangeName: exchangeName.value,
                exchangeType: exchangeType.value,
                durable: true
            })
        });

        const result = await response.json();

        if (!result.success) {
            throw new Error(result.message);
        }

        status.innerHTML = "🟢 Connected";

        log("Connected to RabbitMQ", true);

        connectBtn.disabled = true;
        disconnectBtn.disabled = false;

        // Auto collapse panel
        setTimeout(() => {
            connectionCard.style.display = "none";
        }, 1000);

    } catch (error) {

        connectBtn.disabled = false;

        status.innerHTML = "🔴 Connection failed";

        log(error.message, false);
    }
}


async function disconnectRabbit() {

    try {

        const response = await fetch("/api/disconnect", {
            method: "POST"
        });

        const result = await response.json();

        status.innerHTML = "🔴 Disconnected";

        log("Disconnected from RabbitMQ", true);

        connectBtn.disabled = false;
        disconnectBtn.disabled = true;

        // Show form again
        connectionCard.style.display = "block";

    } catch (error) {

        log(error.message, false);
    }
}

async function publishEvent() {

    const payload = {};
    const headers = {};

    document.querySelectorAll(".payload-key")
        .forEach((input, index) => {

            const key = input.value;
            const value =
                document.querySelectorAll(".payload-value")[index].value;

            if (key) payload[key] = value;
        });

    document.querySelectorAll(".header-key")
        .forEach((input, index) => {

            const key = input.value;
            const value =
                document.querySelectorAll(".header-value")[index].value;

            if (key) headers[key] = value;
        });

    const response = await fetch("/api/publish", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            exchangeName: exchangeName.value,
            routingKey: routingKey.value,
            eventType: eventType.value,
            source: source.value,
            correlationId:
                correlationId.value || crypto.randomUUID(),
            payload,
            headers
        })
    });

    const result = await response.json();

    log(result.message);
}

addPayloadField();
addHeaderField();