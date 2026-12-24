# EyeROV Equipment Tracker

**A Full-Stack Equipment Management Application**

A web-based application developed to manage equipment records efficiently, with user authentication, database integration, and real-time communication support.

## Project Overview

The EyeROV Equipment Tracker is a full-stack web application built as a practical software development project.

The application provides a centralized interface where authenticated users can manage equipment information, including equipment name, type, and availability status.

The frontend communicates with a REST API built using Node.js and Express. MongoDB is used to store application data, while JWT authentication protects equipment-related operations.

## Key Features

- **User Registration & Login:** Secure user authentication using JWT.
- **Password Security:** Password hashing with bcrypt.
- **Equipment Management:** Add, view, update, and delete equipment records.
- **Equipment Information:** Maintain equipment name, type, and status.
- **Protected API Endpoints:** Authentication middleware validates access tokens.
- **Real-Time Communication:** Socket.IO integration for communication between the frontend and backend.
- **Database Integration:** MongoDB with Mongoose.
- **Docker Configuration:** Separate Dockerfiles and Docker Compose configuration for the application services.

## Technology Stack

| Category                | Technologies                      |
| ----------------------- | --------------------------------- |
| Frontend                | React 19, Vite 8, JavaScript, CSS |
| Backend                 | Node.js, Express.js               |
| Database                | MongoDB, Mongoose                 |
| Authentication          | JWT, bcrypt                       |
| API Communication       | Axios, REST API                   |
| Real-Time Communication | Socket.IO                         |
| Containerization        | Docker, Docker Compose            |
| Version Control         | Git, GitHub                       |

## Application Architecture

```text
                 USER
                   |
                   v
          React Frontend
           (Vite - 5173)
                   |
          Axios / Socket.IO
                   |
                   v
          Node.js + Express
              (5000)
                   |
          -------------------
          |        |        |
          v        v        v
       Auth    Equipment  Socket.IO
       Routes    Routes
          |        |
          v        v
       JWT      MongoDB
       bcrypt   (Mongoose)
```

## Project Structure

```text
equipment-tracker/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── EquipmentForm.jsx
│   │   │   └── EquipmentTable.jsx
│   │   ├── pages/
│   │   │   └── Login.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── socket.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── Dockerfile
│   └── package.json
│
├── server/
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── equipmentRoutes.js
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── server.js
│   └── package.json
│
├── docker-compose.yml
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

Install the following tools:

- Node.js and npm
- MongoDB or MongoDB Compass with a running local MongoDB server
- Git

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd equipment-tracker
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/equipment_tracker
JWT_SECRET=your_private_jwt_secret
```

Use a strong private JWT secret. Never upload the `.env` file to GitHub.

Start the backend:

```bash
npm start
```

Backend URL:

`http://localhost:5000`

### 3. Frontend Setup

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

Frontend URL:

`http://localhost:5173`

Make sure MongoDB and the backend are running before using the application.

## Demo Login

| Field       | Details                                    |
| ----------- | ------------------------------------------ |
| Login Email | admin@gmail.com                            |
| Password    | Sumit@1307                                |

**Note:** Demo login requires the corresponding user account to exist in the application's MongoDB database. The application does not currently provide a public hosted demo.

## Docker Setup

Docker configuration is included for the frontend, backend, and MongoDB services.

From the project root, run:

```bash
docker compose up --build
```

To stop the containers:

```bash
docker compose down
```

The configured service ports are:

| Service  |  Port |
| -------- | ----: |
| Frontend |  5173 |
| Backend  |  5000 |
| MongoDB  | 27017 |

Docker must be installed and running before executing these commands.

## Main Application Modules

### 1. Authentication Module

- User registration.
- User login.
- Password hashing using bcrypt.
- JWT token generation and verification.
- Middleware for protecting API routes.

### 2. Equipment Management Module

- Create new equipment records.
- Retrieve and display equipment records.
- Update equipment information.
- Delete equipment records.
- Maintain equipment status.

### 3. Backend API Module

The Express backend handles authentication, equipment operations, database communication, and Socket.IO server configuration.

### 4. Database Module

MongoDB stores user and equipment information. Mongoose is used to define schemas and interact with the database.

## Skills Demonstrated

Through this project, I worked on:

- Full-stack application development.
- React component development and state management.
- REST API development using Express.js.
- MongoDB database integration.
- JWT authentication and password hashing.
- Frontend and backend integration.
- Socket.IO integration.
- Docker and Docker Compose configuration.
- Git and GitHub version control.
- Debugging and application setup.

## Future Enhancements

- Role-based access control for administrators and regular users.
- Equipment search, filtering, and sorting.
- Equipment activity logs.
- Dashboard with equipment statistics.
- Automated testing and validation improvements.
- Cloud deployment.

## Author

**Sumit Dagadu Bhoi**

Computer Engineering

**Project:** EyeROV Equipment Tracker

**GitHub:** (https://github.com/MrSumitbhoi1307/eyEROV-equipment-tracker)

---

*Developed as a hands-on full-stack project to apply frontend development, backend engineering, database management, authentication, and application integration concepts.*
