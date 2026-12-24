# EyeROV Equipment Tracker

**A Full-Stack Equipment Management Application**

A full-stack web application developed to simplify equipment tracking and management through a user-friendly interface, secure authentication, database integration, and real-time communication.

## Project Overview

The EyeROV Equipment Tracker is a full-stack web application developed to manage equipment records efficiently.

The application provides a centralized platform where authenticated users can add, view, update, and delete equipment information, including equipment name, type, and status.

The frontend communicates with a REST API built using Node.js and Express.js. MongoDB is used for data storage, JWT provides authentication, and Socket.IO is integrated for real-time communication.

The project also includes Docker configuration to simplify application setup and containerization.

## Key Features

- **User Registration & Login:** User authentication using JWT.
- **Password Security:** Password hashing using bcrypt.
- **Equipment Management:** Add, view, update, and delete equipment records.
- **Equipment Information:** Manage equipment name, type, and status.
- **Protected API Endpoints:** Authentication middleware validates access tokens.
- **Real-Time Communication:** Socket.IO integration for real-time communication.
- **Database Integration:** MongoDB with Mongoose.
- **Docker Support:** Dockerfiles and Docker Compose configuration for application services.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React 19, Vite 8 |
| Programming Language | JavaScript |
| Styling | CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| API Communication | Axios, REST API |
| Authentication | JSON Web Token (JWT) |
| Password Security | bcrypt |
| Real-Time Communication | Socket.IO, Socket.IO Client |
| Containerization | Docker, Docker Compose |
| Version Control | Git, GitHub |

## Technologies Used

### Frontend Technologies
- **React.js:** Used to build reusable UI components and manage application state.
- **Vite:** Used as the frontend development and build tool.
- **JavaScript:** Handles application logic and user interactions.
- **CSS:** Used for application styling and layout.
- **Axios:** Handles HTTP requests between the frontend and backend.
- **Socket.IO Client:** Provides the frontend connection for real-time communication.

### Backend Technologies
- **Node.js:** JavaScript runtime environment for the backend.
- **Express.js:** Used to develop RESTful API endpoints.
- **Mongoose:** Handles MongoDB schemas and database operations.
- **JWT:** Manages token-based authentication.
- **bcrypt:** Securely hashes user passwords.
- **Socket.IO:** Provides server-side real-time communication support.

### Database
- **MongoDB:** Stores user accounts and equipment records.

### Development & Deployment Tools
- **Docker:** Containerizes the frontend and backend services.
- **Docker Compose:** Defines and manages application services.
- **Git:** Tracks source code changes.
- **GitHub:** Hosts the project repository.

## Application Architecture

```text
                  USER
                    |
                    v
            React Frontend
              (Vite)
                    |
             Axios / Socket.IO
                    |
                    v
           Node.js + Express
                    |
          ---------------------
          |         |         |
          v         v         v
       Auth     Equipment   Socket.IO
       Routes     Routes     Server
          |         |
          v         v
         JWT     MongoDB
        bcrypt  (Mongoose)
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

Make sure the following tools are installed:

- Node.js and npm
- MongoDB or MongoDB Compass with a running MongoDB server
- Git
- Docker Desktop (for Docker setup)

### 1. Clone the Repository

```bash
git clone https://github.com/MrSumitbhoi1307/eyEROV-equipment-tracker.git

cd eyEROV-equipment-tracker
```

### 2. Backend Setup

Navigate to the server directory:

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/equipment_tracker
JWT_SECRET=your_private_jwt_secret
```

**Important:** Replace the JWT secret with a strong private value. Never upload your `.env` file or secret credentials to GitHub.

Start the backend:

```bash
npm start
```

Backend URL:

`http://localhost:5000`

### 3. Frontend Setup

Open a second terminal and navigate to the client directory:

```bash
cd client
npm install
npm run dev
```

Frontend URL:

`http://localhost:5173`

Make sure MongoDB and the backend server are running before accessing the application.

## Demo Login

| Field | Details |
|---|---|
| Login Email | admin@gmail.com |
| Password | Sumit@1307 |

**Note:** The demo login requires the corresponding user account to exist in the application's MongoDB database. No public hosted demo is currently documented.

## Docker Setup

The project includes Dockerfiles for the frontend and backend, along with a Docker Compose configuration.

From the project root directory, run:

```bash
docker compose up --build
```

To stop the containers:

```bash
docker compose down
```

Configured service ports:

| Service | Port |
|---|---:|
| Frontend | 5173 |
| Backend | 5000 |
| MongoDB | 27017 |

**Note:** Docker Desktop must be installed and running before executing Docker commands.

## Main Application Modules

### 1. Authentication Module

- User registration.
- User login.
- Password hashing using bcrypt.
- JWT token generation and verification.
- Authentication middleware for protected API routes.

### 2. Equipment Management Module

- Create new equipment records.
- Retrieve and display equipment records.
- Update existing equipment information.
- Delete equipment records.
- Maintain equipment status.

### 3. Backend API Module

The Express.js backend handles authentication, equipment operations, database communication, and Socket.IO server configuration.

### 4. Database Module

MongoDB stores user and equipment information. Mongoose is used to define schemas and interact with the database.

### 5. Real-Time Communication Module

Socket.IO is integrated into the application to support real-time communication between connected clients.

## Skills Demonstrated

Through this project, I gained practical experience in:

- Full-stack web application development.
- React component development and state management.
- REST API development using Express.js.
- MongoDB database integration.
- JWT-based authentication.
- Password hashing and security.
- Frontend and backend integration.
- Real-time communication using Socket.IO.
- Docker and Docker Compose configuration.
- Git and GitHub version control.
- Application debugging and problem-solving.

## Future Enhancements

- Role-based access control for administrators and regular users.
- Equipment search, filtering, and sorting.
- Equipment activity history.
- Dashboard with equipment statistics.
- Automated testing and improved validation.
- Cloud deployment.

## Author

**Sumit Dagadu Bhoi**

Computer Engineering

**Project:** EyeROV Equipment Tracker

**GitHub:** [MrSumitbhoi1307](https://github.com/MrSumitbhoi1307)

**Repository:** [EyeROV Equipment Tracker](https://github.com/MrSumitbhoi1307/eyEROV-equipment-tracker)

---

*Developed as a hands-on full-stack project to apply frontend development, backend engineering, database management, authentication, real-time communication, and application integration concepts.*