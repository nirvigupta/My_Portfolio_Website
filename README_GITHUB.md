# Nirvi Gupta Portfolio Website

A full-stack personal portfolio website built with:

- Frontend: HTML, CSS, JavaScript
- Backend: Spring Boot REST API
- Database: MySQL

This project converts a resume into a modern personal portfolio website with a responsive dark UI, dynamic project data, and a backend-powered contact form.

## Overview

The project is divided into two parts:

- `frontend/` contains the portfolio UI built with plain HTML, CSS, and JavaScript
- `backend/` contains the Spring Boot application that exposes REST APIs

Main features:

- Responsive portfolio layout
- Dark theme with smooth animations
- Hero section with typing effect
- About, skills, projects, experience, and contact sections
- Resume download button
- Social links for LinkedIn, GitHub, and email
- Contact form connected to Spring Boot and MySQL
- Layered backend architecture with validation and exception handling

## Tech Stack

### Frontend

- HTML5
- CSS3
- JavaScript
- Font Awesome

### Backend

- Java 17+
- Spring Boot
- Spring Web
- Spring Data JPA
- Bean Validation

### Database

- MySQL

## Project Structure

```text
website/
|-- frontend/
|   |-- assets/
|   |   |-- Nirvi-Resume.pdf
|   |   `-- profile-photo.jpeg
|   |-- css/
|   |   `-- style.css
|   |-- js/
|   |   `-- main.js
|   `-- index.html
|-- backend/
|   |-- pom.xml
|   `-- src/
|       |-- main/
|       |   |-- java/com/portfolio/backend/
|       |   |   |-- config/
|       |   |   |-- controller/
|       |   |   |-- dto/
|       |   |   |-- entity/
|       |   |   |-- exception/
|       |   |   |-- repository/
|       |   |   |-- service/
|       |   |   `-- PortfolioBackendApplication.java
|       |   `-- resources/
|       |       |-- application.properties
|       |       `-- schema.sql
|       `-- test/
|           `-- java/com/portfolio/backend/
|               `-- PortfolioBackendApplicationTests.java
|-- README.md
`-- README_GITHUB.md
```

## Resume Content Used

- Name: Nirvi Gupta
- Degree: B.Tech in Computer Science Engineering
- College: Rajasthan College of Engineering for Women (RCEW), Jaipur
- Academic duration: 2023 - 2027
- Internship: Java Full Stack Developer Intern at EUONUS IT Pvt. Ltd.
- Internship duration: 9 July 2025 - 22 August 2025
- Skills: Java, Spring Boot, HTML, CSS, JavaScript, SQL, DBMS, OOPs, Data Structures, Computer Networking, GitHub, Postman, VS Code
- Projects:
  - Student Management System
  - Portfolio Website

## Local Setup

### Prerequisites

- Java 17 or higher
- Maven
- MySQL
- Python or VS Code Live Server for frontend hosting

### 1. Clone the repository

```bash
git clone https://github.com/your-username/your-repository-name.git
cd your-repository-name
```

### 2. Configure MySQL

Create the database:

```sql
CREATE DATABASE portfolio_db;
```

Open `backend/src/main/resources/application.properties` and update the database credentials:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/portfolio_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=Asia/Kolkata
spring.datasource.username=root
spring.datasource.password=your_mysql_password
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
```

### 3. Run the backend

From the `backend` folder:

```bash
cd backend
mvn spring-boot:run
```

Backend runs on:

```text
http://localhost:8080
```

Test endpoint:

```text
http://localhost:8080/api/projects
```

### 4. Run the frontend

From the `frontend` folder:

```bash
cd frontend
python -m http.server 5500
```

If `python` does not work:

```bash
py -m http.server 5500
```

Frontend runs on:

```text
http://localhost:5500
```

## Frontend-Backend Connection

The frontend connects to the backend using `fetch()` calls inside `frontend/js/main.js`.

Current local API base URL:

```javascript
const API_BASE_URL = "http://localhost:8080/api";
```

Used in:

- `GET /api/projects` to load project cards
- `POST /api/contact` to submit contact form data

## API Endpoints

### GET `/api/projects`

Returns project data for the portfolio UI.

Example response:

```json
[
  {
    "title": "Student Management System",
    "category": "Full Stack Project",
    "summary": "A full-stack student management system built with Spring Boot and MySQL.",
    "highlights": [
      "Built a full CRUD flow for managing student records.",
      "Integrated face recognition for student identification."
    ],
    "techStack": [
      "Java",
      "Spring Boot",
      "MySQL"
    ],
    "githubUrl": "https://github.com/nirvigupta"
  }
]
```

### POST `/api/contact`

Stores a contact message in MySQL.

Example request:

```json
{
  "name": "Hiring Manager",
  "email": "hr@example.com",
  "message": "We would like to schedule an interview with you."
}
```

Example response:

```json
{
  "id": 1,
  "name": "Hiring Manager",
  "email": "hr@example.com",
  "message": "We would like to schedule an interview with you.",
  "createdAt": "2026-04-07T16:00:00"
}
```

## Example Postman Request

- Method: `POST`
- URL: `http://localhost:8080/api/contact`
- Header: `Content-Type: application/json`

Body:

```json
{
  "name": "Placement Cell",
  "email": "placement@example.com",
  "message": "Please share your availability for an interview."
}
```

## Backend Architecture

The backend follows a layered architecture:

- `controller` handles HTTP requests and responses
- `service` contains business logic
- `repository` interacts with the database
- `entity` maps Java classes to MySQL tables
- `dto` holds request and response models
- `exception` handles validation and runtime errors centrally

## application.properties

```properties
spring.application.name=portfolio-backend
server.port=8080

spring.datasource.url=jdbc:mysql://localhost:3306/portfolio_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=Asia/Kolkata
spring.datasource.username=root
spring.datasource.password=your_mysql_password
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

spring.jpa.hibernate.ddl-auto=update
spring.jpa.open-in-view=false
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQLDialect

spring.sql.init.mode=never
```

## Database Table

```sql
CREATE TABLE IF NOT EXISTS contact_messages (
    id BIGINT NOT NULL AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(120) NOT NULL,
    message TEXT NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id)
);
```

## Deployment Note

For local development, the frontend uses:

```javascript
const API_BASE_URL = "http://localhost:8080/api";
```

After deployment, replace `localhost` with your deployed backend URL:

```javascript
const API_BASE_URL = "https://your-backend-url/api";
```

Examples:

- Render: `https://your-backend-name.onrender.com/api`
- Railway: `https://your-backend-name.up.railway.app/api`

## Interview Explanation

You can explain this project like this:

> I converted my resume into a full-stack personal portfolio website to showcase both frontend and backend skills in one project. The frontend is built using HTML, CSS, and JavaScript with a responsive dark-themed design, animations, and interactive sections. The backend is built with Spring Boot using layered architecture and exposes REST APIs for project data and contact form submissions. The contact form is connected to MySQL, so the project demonstrates frontend development, API integration, backend structure, and database connectivity together.

## Future Improvements

- Add an admin dashboard for viewing messages
- Save projects in MySQL instead of returning hardcoded project data
- Add email notification on contact form submission
- Deploy frontend and backend online
- Add achievements, certifications, or blog section
