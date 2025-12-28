# Lab Instructions: React Client for Microservices

This document guides you through running the React frontend you just created and explains how data persistence works in this architecture.

## 1. How to Run the Application

The necessary files have been created for you. To start the application, follow these steps:

1.  **Open a terminal** in the project directory (`c:\Users\grandy\microservices\compte-client`).
2.  **Start the development server**:
    ```bash
    npm start
    ```
3.  The application should automatically open in your browser at `http://localhost:3000`.

> [!NOTE]
> Make sure your **Backend Service** (the Spring Boot application running on port `8082`) is running before you use the frontend. If the backend is not running, the list will be empty and adding accounts will fail.

## 2. Using the Application

- **Add Account**: Use the form at the top to enter a balance (Solde), date, and type. Click "Ajouter".
- **View Accounts**: The list below the form will automatically update to show the accounts fetched from the backend.

---

## 3. Data Persistence Explained

You asked: *"Where does the data get persisted?"*

In this architecture, the data is **NOT** persisted in the React application (the frontend).

The flow of data is as follows:

1.  **Frontend (React)**: When you click "Ajouter" or view the list, the React app sends an HTTP request (GET or POST) to the URL defined in `src/config.js` (`http://localhost:8082/api`).
2.  **Backend (API)**: The request is received by your Spring Boot application (the Microservice).
3.  **Database**: The Spring Boot application processes the request and saves/reads the data to/from a **Database**.
    - This database is likely an **H2 Database** (in-memory, data lost on restart) or a **MySQL/PostgreSQL Database** (persistent on disk), depending on how you configured your `application.properties` in the backend project.

**Conclusion**: The data is persisted in the **Database connected to your Backend Microservice**, not in the React code or the browser.
