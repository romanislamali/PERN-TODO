# PERN Stack Project Breakdown for Beginners 

Welcome to the world of full-stack development! This project is a classic **PERN** application. PERN is an acronym that describes the four core technologies used to build this application:

* **P** - **PostgreSQL**: The database where all the data (your "Todos") is saved permanently.
* **E** - **Express.js**: A web framework that runs on the server (backend) to handle network requests.
* **R** - **React**: A frontend library for building the user interface—what you see and click on in your web browser. 
* **N** - **Node.js**: The environment that runs Javascript on your computer (instead of inside a browser), powering your Express backend to talk to the database.

It is helpful to split this app into three main tiers: **The Database**, **The Backend**, and **The Frontend**.

---

## 💾 1. The Database Tier (PostgreSQL in Docker)

Your database acts like a highly organized spreadsheet file that is always running in the background. In your specific case, it's running isolated inside a **Docker container** (which is like a mini virtual machine containing just the database).

* **`database.sql`**: This file is a set of instructions we give to Postgres to set things up.
  * `CREATE DATABASE pern_todo;` — Creates the main database box for our app.
  * `CREATE TABLE todos (...);` — Creates the actual "spreadsheet" inside the database with rows and columns. We give it an `id` column (which auto-counts per item) and a `description` column (for the text of your todo task).

---

## ⚙️ 2. The Backend Tier (Node.js & Express)

The backend acts as the secure middleman (or "waiter") stationed between the frontend (the customer) and the database (the kitchen). It lives entirely in the **`backend/`** folder.

* **`package.json`**: Think of this as the recipe book. It tells Node which extra tools (dependencies) our server needs to install (like Express, or Dotenv for hidden passwords).
* **`.env`**: These are private environment variables. They contain sensitive inputs like your database passwords and connection ports. It keeps secrets out of the raw project code so they aren't accidentally leaked!
* **`db.js`**: This small file focuses entirely on hooking up a digital pipeline to the Postgres database using a tool called `pg` (standing for postgres). It looks at the `.env` settings to know exactly where the database is.
* **`index.js`**: This is the **brains** of the backend. 
  * It starts the Express app and listens for traffic on local port 5000.
  * It sets up **Routes** (APIs), which act as digital doors to interact with the database using common operations known as **CRUD** (Create, Read, Update, Delete):
    * `app.post("/todos")` (Create) -> Accepts text from the frontend, queries the Database and inserts a *new* todo.
    * `app.get("/todos")` (Read) -> Asks the DB for *all* the current todos and sends them to the frontend.
    * `app.put("/todos/:id")` (Update) -> Changes the spelling/text of an *existing* specific todo.
    * `app.delete("/todos/:id")` (Delete) -> Instructs the database to delete a *specific* todo.

---

## 🎨 3. The Frontend Tier (React & Vite)

The frontend is the visual component that boots up in your browser when you go to `http://localhost:5173`. It lives entirely in the **`frontend/`** folder.

Instead of writing one massive disorganized file for the interface, React works by assembling small, reusable Lego blocks called **Components**. 

* **`App.jsx`**: The main parent container. It glues all the smaller components together onto the screen.
* **`InputTodo.jsx`**: The text box and "Add" button at the top of the interface. 
  * *How it works:* When you type, React dynamically remembers what's written in hidden variables called `state`. When you hit submit, it shoots a silent network request down to your Express backend, which then pushes it into the Database.
* **`ListTodos.jsx`**: The table holding all the tasks dynamically. 
  * *How it works:* When the component first loads, it runs a React tool called `useEffect` to ask your backend, "Hey, what are the current tasks?". The backend replies with the database rows, and React renders them inside the table layout!
* **`EditTodo.jsx`**: A floating pop-up (modal) component attached to every single row that allows you to change a task via `PUT` network requests.
* **`index.css`**: The stylistic rulebook! We use CSS variables to standardize colors and apply sleek dark modes, drop-shadows, and glowing neon text gradients so the site feels modern and premium.

### Putting It All Together
1. You type a new task in React's input field (`InputTodo.jsx`).
2. React talks to your Node.js backend server over internet protocols (`fetch` to `localhost:5000`).
3. Node (`index.js`) captures the request, converts it to an SQL insertion script, and sends it to Postgres (`db.js`).
4. Postgres (`greenlc` docker) successfully saves the data permanently into your hard drive!
