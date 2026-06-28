# Task Manager API MongoDB 🚀

A RESTful Task Management API built with **Node.js**, **Express.js**, and **MongoDB**. This project demonstrates backend development concepts such as CRUD operations, API routing, controllers, services, and database integration.

## ✨ Features

* Create a new task
* Retrieve all tasks
* Retrieve a single task by ID
* Update existing tasks
* Delete tasks
* RESTful API architecture
* MongoDB database integration
* Organized project structure using controllers, routes, and services
* API testing using Postman

## 🛠️ Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* JavaScript (ES6)
* Postman

## 📁 Project Structure

```text
task-manager-api-mongodb/
├── controllers/
├── models/
├── routes/
├── services/
├── config/
├── app.js
├── server.js
├── package.json
└── .env
```

## ⚙️ Installation

### Clone the repository

```bash
git clone https://github.com/AhmadMujtaba2005/task-manager-api-mongodb.git
```

### Navigate to the project directory

```bash
cd task-manager-api-mongodb
```

### Install dependencies

```bash
npm install
```

### Create a `.env` file

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

### Start the development server

```bash
npm run dev
```

or

```bash
npm start
```

## 📌 API Endpoints

| Method | Endpoint     | Description       |
| ------ | ------------ | ----------------- |
| GET    | `/tasks`     | Get all tasks     |
| GET    | `/tasks/:id` | Get task by ID    |
| POST   | `/tasks`     | Create a new task |
| PUT    | `/tasks/:id` | Update a task     |
| DELETE | `/tasks/:id` | Delete a task     |

## 🧪 Testing

The API endpoints were tested using **Postman**.

## 🎯 Learning Outcomes

* REST API Development
* CRUD Operations
* Express Routing
* MVC Architecture
* MongoDB Integration
* Error Handling
* API Testing with Postman

## 👨‍💻 Author

**Ahmad Mujtaba**

* GitHub: https://github.com/AhmadMujtaba2005
* LinkedIn: https://www.linkedin.com/in/ahmad-mujtaba-m042

---

⭐ Feel free to fork, explore, and contribute!
