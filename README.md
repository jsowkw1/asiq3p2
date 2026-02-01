# Football Management System (Assignment 3, Part 2)

## Deployed URL
**Live Demo:** [https://asiq3p2.onrender.com/](https://asiq3p2.onrender.com/)

## Group Members
- **Sarsenbek Beknazar**
- **Sagym Mukhammedzhan**
- **Zhienbek Muslim**
- **Tugelbayev Aidyn**

## Project Description
This project is a full-stack web application designed for managing football-related records. It demonstrates the implementation of a RESTful API, database integration, and cloud deployment. The application allows users to perform all CRUD operations through a clean, responsive web interface.

## Features (CRUD)
- **Create**: Add new players or items with a title and description via the web form.
- **Read**: View a real-time list of all records stored in MongoDB Atlas.
- **Update**: Modify existing records using the "Edit" function and browser prompts.
- **Delete**: Remove records from the database instantly.
- **Error Handling**: Custom 404 page for non-existent routes.

## 🛠 Tech Stack
- **Frontend**: HTML5, CSS3, JavaScript (Fetch API).
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB Atlas (NoSQL).
- **Deployment**: Render.com.
- **Version Control**: GitHub.

## Environment Variables
The following variables are configured in the production environment (Render) to ensure security:
- `PORT`: The port on which the server runs (default: 3000).
- `MONGO_URI`: The secret connection string for MongoDB Atlas (excluded from Git for security).

## Project Structure
```text
Project-Root/
├── public/              # Frontend static files
│   ├── index.html       # Main CRUD interface
│   ├── home.html        # Information page
│   ├── about.html       # Team details
│   ├── contact.html     # Feedback form
│   ├── 404.html         # Error page
│   ├── style.css        # Main stylesheet
│   └── script.js        # Client-side logic (Fetch API)
├── .gitignore           # Files excluded from version control
├── package.json         # Project dependencies and scripts
└── server.js            # Express server and API routes
