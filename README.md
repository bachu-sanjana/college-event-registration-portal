# 🎓 College Event Registration Portal

A full-stack web application designed to simplify college event discovery, registration, and event management through a centralized platform.

\<p align="center">   \<img src="[https://img.shields.io/badge/React-19-blue?logo=react](https://img.shields.io/badge/React-19-blue?logo=react)" />   \<img src="[https://img.shields.io/badge/Node.js-Backend-green?logo=node.js](https://img.shields.io/badge/Node.js-Backend-green?logo=node.js)" />   \<img src="[https://img.shields.io/badge/Express.js-API-black?logo=express](https://img.shields.io/badge/Express.js-API-black?logo=express)" />   \<img src="[https://img.shields.io/badge/MySQL-Database-blue?logo=mysql](https://img.shields.io/badge/MySQL-Database-blue?logo=mysql)" />   \<img src="[https://img.shields.io/badge/Status-In%20Development-orange](https://img.shields.io/badge/Status-In%20Development-orange)" /> \</p>

## 📌 About The Project

The College Event Registration Portal is a web-based platform that provides students with an easy way to explore college events and register for activities.

It also provides administrators with tools to create, update, and manage events through a dedicated dashboard.

The application aims to make college event management more organized, accessible, and efficient.

## ✨ Features

### 👨‍🎓 Student Features

- User registration and login.
- Browse available college events.
- View detailed event information.
- Register for events.
- Check remaining event seats.
- View personal event registrations.
- Password hashing for secure password storage.

### 🛠️ Admin Features

- Dedicated admin dashboard.
- Create new college events.
- Update existing event details.
- Manage event information.
- Set event capacity and other details.

## 🧰 Tech Stack

| Technology | Purpose              |
| ---------- | -------------------- |
| React.js   | Frontend development |
| Vite       | Frontend build tool  |
| Node.js    | Backend runtime      |
| Express.js | REST API development |
| MySQL      | Database             |
| mysql2     | MySQL connectivity   |
| bcryptjs   | Password hashing     |
| CSS        | Styling              |

## 📂 Project Structure

```text
college-event-registration-portal/
│
├── backend/
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── public/
│
├── src/
│   ├── assets/
│   ├── components/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/bachu-sanjana/college-event-registration-portal.git
```

### 2. Navigate to the Project

```bash
cd college-event-registration-portal
```

### 3. Install Frontend Dependencies

```bash
npm install
```

### 4. Install Backend Dependencies

```bash
cd backend
npm install
```

### 5. Configure Environment Variables

Create a `.env` file inside the backend directory.

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=college_events
```

Configure your MySQL database and create the required tables (`users`, `events`, and `registrations`) with the columns used by the application.

### 6. Start the Backend

```bash
node server.js
```

The backend runs at:

`http://localhost:5000`

### 7. Start the Frontend

Open another terminal in the project root directory.

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## 🔗 API Endpoints

| Method | Endpoint                    | Description             |
| ------ | --------------------------- | ----------------------- |
| POST   | `/register`                 | Register a new user     |
| POST   | `/login`                    | Authenticate a user     |
| GET    | `/events`                   | Retrieve all events     |
| GET    | `/events/:id`               | Retrieve event details  |
| POST   | `/events/:id/register`      | Register for an event   |
| GET    | `/my-registrations/:userId` | View user registrations |
| POST   | `/admin/events`             | Create an event         |
| PUT    | `/admin/events/:id`         | Update an event         |
| DELETE | `/admin/events/:id`         | Delete an event         |

## 📸 Application Screenshots

Screenshots of the application will be added here.

- Home Page
- Events Page
- Event Details Page
- Student Registration and Login
- Admin Dashboard

## 🚀 Future Improvements

- Online deployment.
- Improved authentication and authorization.
- Event registration confirmation notifications.
- Enhanced admin event management.
- Improved responsive design.
- Automated testing.

## 👩‍💻 Author

**Sanjana Bachu**

GitHub: [@bachu-sanjana](https://github.com/bachu-sanjana)

---

⭐ If you find this project interesting, consider giving the repository a star!
