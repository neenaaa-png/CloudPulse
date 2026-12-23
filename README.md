# CloudPulse

CloudPulse is a full-stack IT incident management application built with the MERN stack. It helps teams record service disruptions, prioritize incidents, assign engineers, track their lifecycle, and monitor resolution progress from one workspace.

## Features

- Overview dashboard with total, active, critical active, and resolved incident counts.
- Severity breakdown and incident lifecycle visualizations derived from stored incidents.
- Separate Overview and Incidents views with sidebar navigation.
- Create, retrieve, update, and delete incidents.
- Search by title, description, or affected service; filter by severity and status.
- Engineer assignment and resolution notes.
- Mongoose schema validation, timestamps, and centralized API error handling.
- Responsive sage-green interface with loading, empty, and error states.
- Persistent incident storage using MongoDB Atlas.

## Application screenshots

### Overview dashboard

![CloudPulse overview dashboard](screenshots/overview.png)

### Incident register

![CloudPulse incident register with search and filters](screenshots/incidents.png)

### Create incident

![CloudPulse incident creation form](screenshots/create-incident.png)

### Incident resolution

![CloudPulse resolved incident](screenshots/resolved-incident.png)

## Technology stack

| Layer | Technology |
| --- | --- |
| Frontend | React, Vite, JavaScript, CSS, Lucide React |
| Backend | Node.js, Express, CommonJS |
| Database | MongoDB Atlas, Mongoose |
| Development tools | VS Code, Code0, Git, npm, Nodemon |

## Architecture

```text
React frontend
    |
    | HTTP / JSON
    v
Express REST API
    |
    v
Routes -> Controllers -> Mongoose model -> MongoDB Atlas
```

### Project structure

```text
CloudPulse/
├── client/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── server/
│   ├── controllers/
│   │   └── incidentController.js
│   ├── middleware/
│   │   └── errorHandler.js
│   ├── models/
│   │   └── Incident.js
│   ├── routes/
│   │   └── incidentRoutes.js
│   ├── server.js
│   └── package.json
└── README.md
```

## Getting started

### Prerequisites

- Node.js and npm (a Node.js version supported by the installed Vite version).
- Git.
- A MongoDB Atlas cluster and database user.
- Network access to the Atlas cluster from the machine running the backend.

### 1. Clone the repository

```bash
git clone https://github.com/neenaaa-png/CloudPulse.git
cd CloudPulse
```

### 2. Configure and start the backend

```bash
cd server
npm install
```

Create a local `server/.env` file using your own Atlas connection string:

```dotenv
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-host>/cloudpulse
```

Replace the placeholders with your own database credentials and cluster host. If your database password contains reserved URI characters, percent-encode those characters. Add your current public IP address to your Atlas IP access list.

Never commit `.env` or real database credentials to GitHub.

```bash
npm run dev
```

The server connects to MongoDB before listening on port 5000.

Health endpoint: `http://localhost:5000/api/health`

### 3. Configure and start the frontend

In a second terminal, from the repository root:

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173`.

By default, the frontend uses `http://localhost:5000/api`. To use a different API base URL, set `VITE_API_URL` in a local client environment file. Include the `/api` path. Do not put database credentials in a frontend environment variable.

### 4. Production build

```bash
cd client
npm run build
```

Vite generates the production frontend in `client/dist`.

## REST API

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /health | API health check |
| POST | /incidents | Create an incident |
| GET | /incidents | Retrieve incidents, newest first |
| GET | /incidents/:id | Retrieve an incident by ID |
| PUT | /incidents/:id | Update an incident |
| DELETE | /incidents/:id | Delete an incident |

The incident list API supports search, severity, and status query parameters. The frontend also applies filters to its loaded incident list.

Example query: `GET /api/incidents?severity=Critical&status=Open`

### Example incident payload

```json
{
  "title": "Payment gateway unavailable",
  "description": "Users are unable to complete payments.",
  "service": "Payment API",
  "severity": "Critical",
  "status": "Open",
  "assignedTo": "Engineer",
  "resolutionNotes": ""
}
```

## Incident data model

| Field | Description |
| --- | --- |
| title | Required, trimmed, maximum 150 characters |
| description | Required, trimmed, maximum 2000 characters |
| service | Required, trimmed affected service |
| severity | Low, Medium, High, Critical; defaults to Medium |
| status | Open, Investigating, Resolved; defaults to Open |
| assignedTo | Optional engineer or team name |
| resolutionNotes | Optional notes on the resolution |
| createdAt / updatedAt | Automatically managed timestamps |

Engineer assignment is stored as text; this version does not include a user-account system.

## Testing and validation

Manual testing was performed during development:

- API health and MongoDB connection.
- Required-field validation using Mongoose.
- Incident creation, retrieval, update, and deletion using PowerShell and the application.
- Dashboard counts, navigation, search, and filters.
- Data persistence after browser refresh.
- Vite production build (`npm run build`).

The production build completed successfully. These are manual checks, not an automated test suite.

## AI development experience: Code0

I used the [Code0 VS Code extension](https://marketplace.visualstudio.com/items?itemName=frigga.code0) to assist with development, rather than treating generated code as complete without verification.

| Development activity | How Code0 helped | Independent verification | Final outcome |
| --- | --- | --- | --- |
| Application planning | Suggested a MERN architecture, incident schema, API routes, and implementation plan. | Reviewed the proposed features and chose a manageable incident-management scope. Compared the route and folder structure with the implemented application. | A structured full-stack project with a focused incident workflow. |
| Express server | Assisted with the initial server setup, middleware, and health endpoint. | Started the backend and opened the health endpoint in the browser to confirm the response. | Working Express API with JSON middleware, CORS, and a health endpoint. |
| MongoDB integration | Helped implement the Mongoose connection using an environment variable. | Confirmed the database connection in the terminal, diagnosed Atlas access issues, and tested database persistence. | Working Atlas connection before the Express server starts. |
| Incident model and APIs | Suggested the Mongoose schema, CRUD controllers, routes, validation, and error middleware. | Tested required-field validation and used PowerShell and browser requests to create, retrieve, update, and delete incidents. | Functional incident API with schema validation and persistent records. |
| React frontend | Generated the initial dashboard, form, table, filters, and API integration. | Ran the frontend, tested navigation and incident workflows, and confirmed the Vite production build succeeded. | Working React application with live incident analytics and management views. |

Code0 supported the initial implementation. I reviewed and integrated its suggestions, tested the major workflows, and used additional assistance to refine the dashboard layout, navigation, and sage-green presentation. Manual testing and the production build were used to check the integrated application.

## Scope and future improvements

CloudPulse is currently a development/demo application. Authentication, role-based permissions, incident activity history, pagination, automated API testing, and real-time notifications are potential future improvements. Do not expose this unauthenticated application to real operational data without introducing access controls and reviewing deployment security.

## Author

Developed by Annie Neena.
