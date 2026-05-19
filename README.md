# 🚀 Smart Complaint & Service Management System

> A full-stack complaint handling and service workflow platform built using **Spring Boot**, **REST APIs**, and **MySQL**.
> Designed to streamline complaint management with secure role-based access, live status tracking, and AI-inspired automated priority prediction for faster issue resolution.

---

## ✨ Features

### 🔐 Authentication & Role-Based Access Control (RBAC)

* Secure login and registration system
* Separate workflows for **Users** and **Administrators**
* Protected backend APIs using role-based authorization

### 👤 User Portal

* Register and authenticate users
* Submit new service complaints/issues
* Track complaint progress in real-time
* View complaint history and status updates

### 🛠️ Admin Dashboard

* Centralized dashboard for complaint management
* View all submitted complaints across the system
* Update complaint statuses:

  * Pending
  * In Progress
  * Resolved
* Manage service workflows efficiently

### 🤖 AI-Inspired Automated Triage

* Automatic complaint priority prediction
* Helps administrators identify urgent complaints faster
* Improves response time and workflow efficiency

### 🌐 REST API-Based Architecture

* Spring Boot backend exposes RESTful APIs
* Frontend communicates using JavaScript `fetch()` calls
* Clean separation between frontend and backend layers

---

# 🛠️ Tech Stack

## Backend

![Java](https://img.shields.io/badge/Java-17-orange?style=for-the-badge\&logo=openjdk)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.x-brightgreen?style=for-the-badge\&logo=springboot)
![Spring Data JPA](https://img.shields.io/badge/Spring_Data_JPA-JPA-blue?style=for-the-badge)
![Hibernate](https://img.shields.io/badge/Hibernate-ORM-brown?style=for-the-badge\&logo=hibernate)

## Frontend

![HTML5](https://img.shields.io/badge/HTML5-Markup-orange?style=for-the-badge\&logo=html5)
![CSS3](https://img.shields.io/badge/CSS3-Styling-blue?style=for-the-badge\&logo=css3)
![Bootstrap](https://img.shields.io/badge/Bootstrap-UI_Framework-purple?style=for-the-badge\&logo=bootstrap)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow?style=for-the-badge\&logo=javascript)

## Database

![MySQL](https://img.shields.io/badge/MySQL-Database-blue?style=for-the-badge\&logo=mysql)

---

# 📋 Prerequisites

Before running this project, ensure you have the following installed:

* ☕ Java 17+
* 📦 Maven
* 🛢️ MySQL Server
* 💻 IDE (IntelliJ IDEA / VS Code / Eclipse)

---

# ⚙️ Getting Started

## 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/smart-complaint-management-system.git

cd smart-complaint-management-system
```

---

## 2️⃣ Create the MySQL Database

Open MySQL and create a database:

```sql
CREATE DATABASE complaint_management;
```

---

## 3️⃣ Configure Database Credentials

Update the `src/main/resources/application.properties` file:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/complaint_management
spring.datasource.username=YOUR_USERNAME
spring.datasource.password=YOUR_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
```

---

## 4️⃣ Build the Project

```bash
mvn clean install
```

---

## 5️⃣ Run the Spring Boot Application

```bash
mvn spring-boot:run
```

Or run the main class directly from your IDE.

---

## 6️⃣ Access the Application

Open your browser and visit:

```bash
http://localhost:8080
```

---

# 🧩 Project Architecture

```text
Frontend (HTML/CSS/JS)
        │
        │ fetch() API Calls
        ▼
Spring Boot REST APIs
        │
        ▼
Service Layer
        │
        ▼
Spring Data JPA / Hibernate
        │
        ▼
MySQL Database
```

