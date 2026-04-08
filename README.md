# Nirvi Gupta Portfolio Website

A full-stack personal portfolio website built from resume content using HTML, CSS, JavaScript, Spring Boot, and MySQL.

This project is beginner-friendly, professional, and structured in a way that is easy to explain during placement interviews.

## Folder Structure

```text
website/
├── frontend/
│   ├── assets/
│   │   ├── Nirvi-Resume.pdf
│   │   └── profile-photo.jpeg
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── main.js
│   └── index.html
├── backend/
│   ├── pom.xml
│   └── src/
│       ├── main/
│       │   ├── java/com/portfolio/backend/
│       │   │   ├── config/
│       │   │   ├── controller/
│       │   │   ├── dto/
│       │   │   ├── entity/
│       │   │   ├── exception/
│       │   │   ├── repository/
│       │   │   ├── service/
│       │   │   └── PortfolioBackendApplication.java
│       │   └── resources/
│       │       ├── application.properties
│       │       └── schema.sql
│       └── test/
│           └── java/com/portfolio/backend/
│               └── PortfolioBackendApplicationTests.java
└── README.md
```

## Features

- Modern dark-themed responsive portfolio
- Smooth scrolling, reveal animations, transitions, and typing effect
- Resume download button
- Social links for LinkedIn, GitHub, and email
- Skills section with animated progress bars
- Dynamic project cards from Spring Boot API
- Contact form connected to Spring Boot and MySQL
- Layered backend architecture with validation and exception handling

## Resume-Based Content Used

- Name: Nirvi Gupta
- Degree: B.Tech in Computer Science Engineering
- College: Rajasthan College of Engineering for Women (RCEW), Jaipur
- Duration: 2023 - 2027
- Internship: Java Full Stack Developer Intern at EUONUS IT Pvt. Ltd.
- Internship period: 9 July 2025 - 22 August 2025
- Skills: Java, Spring Boot, HTML, CSS, JavaScript, SQL, DBMS, OOPs, Data Structures, Computer Networking, GitHub, Postman, VS Code
- Projects:
  - Student Management System
  - Portfolio Website
- Email: guptanirvi06@gmail.com
- LinkedIn: [nirvi-gupta-515a2a280](https://www.linkedin.com/in/nirvi-gupta-515a2a280)
- GitHub: [nirvigupta](https://github.com/nirvigupta)

## Frontend Setup

1. Open a terminal in the `frontend` folder.
2. Start a simple local server.
3. Recommended options:
   - Use the VS Code Live Server extension.
   - Or run:

```bash
python -m http.server 5500
```

4. Open:

```text
http://127.0.0.1:5500
```

## Backend Setup

### Prerequisites

- Java 17 or above
- Maven
- MySQL installed and running

### Steps

1. Create the database if it does not already exist:

```sql
CREATE DATABASE portfolio_db;
```

2. Open `backend/src/main/resources/application.properties`.
3. Update:

```properties
spring.datasource.username=root
spring.datasource.password=your_mysql_password
```

4. Move into the backend folder:

```bash
cd backend
```

5. Run the Spring Boot app:

```bash
mvn spring-boot:run
```

6. Backend base URL:

```text
http://localhost:8080
```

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

spring.sql.init.mode=always
```

## Contact Table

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

## API Endpoints

### POST `/api/contact`

Stores a contact message in MySQL.

Example request body:

```json
{
  "name": "Hiring Manager",
  "email": "hr@example.com",
  "message": "We would like to schedule an interview with you."
}
```

Example success response:

```json
{
  "id": 1,
  "name": "Hiring Manager",
  "email": "hr@example.com",
  "message": "We would like to schedule an interview with you.",
  "createdAt": "2026-04-07T16:00:00"
}
```

### GET `/api/projects`

Returns project data for the frontend portfolio cards.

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

## How Frontend Connects to Backend

The frontend uses `fetch()` inside `frontend/js/main.js`.

- `GET /api/projects` runs when the portfolio page loads.
- The project cards are filled with API data from Spring Boot.
- `POST /api/contact` runs when the form is submitted.
- The form sends JSON from the browser to the backend.
- Spring Boot validates the request and stores it in MySQL using JPA.

Frontend API base URL:

```javascript
const API_BASE_URL = "http://localhost:8080/api";
```

## Layered Architecture

- `controller`: handles REST endpoints
- `service`: contains business logic
- `repository`: communicates with MySQL
- `entity`: maps database tables
- `dto`: request and response models
- `exception`: centralizes validation and error handling

## How to Explain This Project in an Interview

Use this short explanation:

> I converted my resume into a full-stack personal portfolio website to showcase both frontend and backend skills in one project.  
> The frontend is built using pure HTML, CSS, and JavaScript with a responsive dark theme, animations, skill bars, and a contact form.  
> The backend is built in Spring Boot using layered architecture with controllers, services, repositories, DTOs, validation, and exception handling.  
> I also connected the contact form to MySQL so submitted messages are stored in a database, and I exposed a project API to populate the portfolio dynamically.

## Interview Talking Points

- Why Spring Boot:
  - It is widely used in industry and ideal for building REST APIs quickly.
- Why vanilla HTML, CSS, and JavaScript:
  - It demonstrates strong frontend fundamentals without depending on frameworks.
- What the project demonstrates:
  - UI design, API integration, validation, database connectivity, and clean architecture.
- What makes it placement-ready:
  - It combines frontend, backend, database, and real deployment-style structure in one portfolio project.

## Future Improvements

- Add an admin dashboard to view contact messages
- Store projects in MySQL instead of returning hardcoded project data
- Add email notifications on form submission
- Deploy frontend and backend online
- Add a blog or achievements section
