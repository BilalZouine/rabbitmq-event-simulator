# RabbitMQ Event Simulator

A lightweight web application built with Node.js that allows developers to connect to a RabbitMQ broker, configure exchanges dynamically, and publish custom events through an intuitive user interface.

This tool is designed for local development, testing, debugging, and validating event-driven architectures without requiring dedicated producer services.

## Features

* Connect and disconnect from RabbitMQ directly from the UI
* Configure RabbitMQ connection settings without using environment variables
* Create and configure exchanges dynamically
* Publish events to any routing key
* Dynamic payload builder
* Dynamic message headers builder
* Real-time activity logs
* Automatic event metadata generation
* Support for multiple exchange types:

  * Topic
  * Direct
  * Fanout
  * Headers

## Technology Stack

* Node.js
* Express.js
* RabbitMQ
* AMQP (`amqplib`)
* HTML5
* CSS3
* Vanilla JavaScript

## Project Structure

```text
rabbitmq-event-simulator/
│
├── server.js
├── package.json
├── Dockerfile
├── .dockerignore
├── .gitignore
│
└── public/
    ├── index.html
    ├── style.css
    └── app.js
```

## Getting Started

### Prerequisites

* Node.js 18+
* RabbitMQ Server

Example RabbitMQ Docker container:

```bash
docker run -d \
  --hostname rabbitmq \
  --name rabbitmq \
  -p 5672:5672 \
  -p 15672:15672 \
  rabbitmq:4-management
```

RabbitMQ Management UI:

```text
http://localhost:15672
```

Default credentials:

```text
Username: guest
Password: guest
```

## Installation

Clone the repository:

```bash
git clone https://github.com/your-username/rabbitmq-event-simulator.git

cd rabbitmq-event-simulator
```

Install dependencies:

```bash
npm install
```

Start the application:

```bash
npm start
```

Open your browser:

```text
http://localhost:3000
```

## Docker

### Build Image

```bash
docker build -t rabbitmq-event-simulator .
```

### Run Container

```bash
docker run -d \
  --name rabbitmq-event-simulator \
  -p 3000:3000 \
  rabbitmq-event-simulator
```

Application URL:

```text
http://localhost:3000
```

## Usage

### Step 1: Configure RabbitMQ Connection

Fill in the connection information:

| Field         | Example      |
| ------------- | ------------ |
| Host          | localhost    |
| Port          | 5672         |
| Username      | guest        |
| Password      | guest        |
| Virtual Host  | /            |
| Exchange Name | aerix.events |
| Exchange Type | topic        |

Click **Connect**.

---

### Step 2: Configure Event

Example:

```text
Routing Key : identity.user.created
Event Type : USER_CREATED
Source      : identity-service
```

---

### Step 3: Build Payload

Example payload fields:

| Key            | Value                                       |
| -------------- | ------------------------------------------- |
| userId         | usr_001                                     |
| email          | [user@example.com](mailto:user@example.com) |
| organizationId | org_123                                     |
| role           | ORGANIZATION_ADMIN                          |

Generated payload:

```json
{
  "userId": "usr_001",
  "email": "user@example.com",
  "organizationId": "org_123",
  "role": "ORGANIZATION_ADMIN"
}
```

---

### Step 4: Publish Event

Click **Publish Event**.

The simulator will publish the message to the configured exchange and routing key.

## Example Event

```json
{
  "eventId": "d3f6a7f2-98cb-43fd-9d5b-30d54f5148cf",
  "eventType": "USER_CREATED",
  "timestamp": "2026-06-23T18:00:00Z",
  "source": "identity-service",
  "correlationId": "corr-123456",
  "payload": {
    "userId": "usr_001",
    "email": "user@example.com",
    "organizationId": "org_123"
  }
}
```

## Example Routing Keys

```text
identity.user.created
identity.user.updated
identity.user.deleted

organization.created
organization.updated

reservation.created
reservation.checked_in
reservation.checked_out

restaurant.order.created
restaurant.order.completed

notification.email.send
notification.sms.send
```

## Future Enhancements

* Queue management
* Dead Letter Queue support
* Message scheduling
* Event templates
* Import/Export payloads
* Event history persistence
* Dark mode
* WebSocket real-time monitoring
* Event replay support

## Contributing

Contributions, issues, and feature requests are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Push your branch.
5. Open a Pull Request.

## License

This project is licensed under the MIT License.
