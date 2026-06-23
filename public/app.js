function log(message) {
    const logs = document.getElementById("logs");

    logs.innerHTML += `
        <div>[${new Date().toLocaleTimeString()}] ${message}</div>
    `;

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

    if (result.success) {
        status.innerText = "🟢 Connected";
        log(result.message);
    } else {
        log(result.message);
    }
}

async function disconnectRabbit() {

    const response = await fetch("/api/disconnect", {
        method: "POST"
    });

    const result = await response.json();

    status.innerText = "🔴 Disconnected";

    log(result.message);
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