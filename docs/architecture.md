# System Architecture

## 1. Overview

The College Event Registration Portal follows a client-server architecture consisting of three main layers:

- **Frontend:** React.js application built using Vite.
- **Backend:** Node.js and Express.js REST API.
- **Database:** MySQL for persistent data storage.

## 2. Architecture Diagram

```mermaid
flowchart TD
    A[Student / Admin] --> B[React Frontend]
    B --> C[Express REST API]
    C --> D[Node.js Backend]
    D --> E[MySQL Database]
    E --> D
    D --> C
    C --> B
```

## 3. Frontend Layer

The frontend is developed using React.js and provides the user interface.

Responsibilities:
- Display available college events.
- Handle student registration and login.
- Display event details.
- Allow students to register for events.
- Provide an admin dashboard for event management.

## 4. Backend Layer

The backend is developed using Node.js and Express.js.

Responsibilities:
- Handle HTTP requests.
- Process user authentication.
- Communicate with the MySQL database.
- Manage event-related operations.
- Handle student event registrations.

## 5. Database Layer

MySQL is used to store application data.

The database includes information related to:

- Users
- Events
- Event registrations

## 6. Application Workflow

1. A student or administrator accesses the React application.
2. The frontend sends requests to the Express API.
3. The backend processes the requests.
4. The backend interacts with MySQL when database operations are required.
5. The API returns a response to the frontend.
6. React updates the interface based on the response.

## 7. Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Vite |
| Backend | Node.js, Express.js |
| Database | MySQL |
| Authentication | bcryptjs |
| API Communication | HTTP / REST |

---

*This document describes the high-level architecture of the College Event Registration Portal.*
