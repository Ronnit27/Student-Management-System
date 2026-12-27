# Student Management System

A web-based Student Management System developed as an MCA final-year project using Java, Spring Boot, MySQL, HTML, CSS, and JavaScript.

## Project Overview

The Student Management System helps manage student records digitally. Users can add, view, update, and delete student information through a simple web interface.

## Features

- Add new student records
- View all students
- Update student details
- Delete student records
- Store data in MySQL database
- REST API integration
- Simple and user-friendly interface

## Technologies Used

| Technology | Purpose |
|---|---|
| Java | Backend programming |
| Spring Boot | Backend framework |
| MySQL | Database |
| HTML | Web page structure |
| CSS | Styling |
| JavaScript | Frontend functionality |
| Maven | Project management |
| VS Code | Code editor |

## Project Structure

```text
studentmanagement/
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── src/
│   └── main/
│       ├── java/
│       └── resources/
├── pom.xml
├── mvnw.cmd
└── README.md
```

## Prerequisites

- Java JDK
- MySQL Server
- Visual Studio Code
- Git

## How to Run

1. Clone this repository:

```bash
git clone https://github.com/Ronnit27/Student-Management-System.git
```

2. Open the project folder in VS Code.

3. Configure your MySQL database connection in `application.properties`. Set the database URL, username, and password according to your local MySQL setup.

4. Start the Spring Boot application:

```powershell
.\mvnw.cmd spring-boot:run
```

5. Open `frontend/index.html` in your browser.

## REST API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/students` | View students |
| POST | `/students` | Add student |
| PUT | `/students/{id}` | Update student |
| DELETE | `/students/{id}` | Delete student |

## Future Improvements

- Student search functionality
- User authentication
- Dashboard
- Pagination
- Improved UI design

## Developer

**Ronnit Suman**

GitHub: https://github.com/Ronnit27

---

*This project is developed for academic learning and MCA final-year project purposes.*