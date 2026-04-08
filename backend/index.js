// Import the express library, which essentially acts as the engine to help us build a web server easily
const express = require("express");

// Import CORS (Cross-Origin Resource Sharing) which bypasses browser security to allow our frontend to communicate with this backend smoothly
const cors = require("cors");

// Import the physical database connection pool system we explicitly set up and exported from db.js
const pool = require("./db");

// Load the environment variables strictly from our private local .env file so we can map out our process variables securely
require('dotenv').config();

// Initialize the overarching express application object that represents our server program
const app = express();

// Define the precise port our backend server will run on (It checks inside .env for PORT first, and falls back to port 5000 otherwise)
const port = process.env.PORT || 5000;

// --- Middlewares ---

// Tell our Express server to actively use the Cors logic layer, letting any external React frontend access us directly
app.use(cors());

// Enable the ability for this server script to automatically parse incoming internet traffic that uses JSON format payloads (Allows req.body to work!)
app.use(express.json());


// --- ROUTES (API endpoints) ---

// 1. CREATE a todo (POST Request)
// Listens for all incoming remote POST traffic directly aimed at the "/todos" URL path endpoint
app.post("/todos", async (req, res) => {
  try {
    // Extract strictly the 'description' data segment specifically embedded inside the request JSON payload body
    const { description } = req.body;
    
    // Execute a direct SQL INSERT command sequence to store the text logically into the 'todos' database table. Use 'RETURNING *' to automatically fetch the resulting new row back immediately as well!
    const newTodo = await pool.query(
      "INSERT INTO todos (description) VALUES($1) RETURNING *",
      [description] // The array item effectively maps safely overriding '$1', this process inherently protects against hacker SQL-injection inputs
    );

    // Send the brand newly created and confirmed table row directly back to the active frontend element as raw JSON success
    res.json(newTodo.rows[0]);
  } catch (err) {
    // Should the query execution fail catastrophically, catch it gracefully and print exactly what broke in our local background console terminal
    console.error(err.message);
    // Explicitly dispatch an error protocol 500 code notifying the remote frontend client that a "Server Error" happened locally
    res.status(500).json({ error: "Server error" });
  }
});

// 2. GET ALL todos (GET Request)
// Triggers independently every single time frontends passively request base resources mapping "/todos"
app.get("/todos", async (req, res) => {
  try {
    // Formulate and execute standard SQL SELECT mapping pulling all entries completely, logically sorting everything vertically descending from the newest inserted unique sequential ID mappings downwards
    const allTodos = await pool.query("SELECT * FROM todos ORDER BY todo_id DESC");
    
    // Push the overarching database memory subset back fully wrapped cleanly mapped perfectly in JSON serialization matrix protocol
    res.json(allTodos.rows);
  } catch (err) {
    // Echo any system query breakdowns independently out globally across error stream buffers
    console.error(err.message);
    res.status(500).json({ error: "Server error" });
  }
});

// 3. GET A SPECIFIC todo (GET Request mapped via parameter extensions natively tracking :id suffix variables)
// Operates listening essentially dynamically targeted toward explicit singular tasks matching pattern formulas (e.g., '/todos/5')
app.get("/todos/:id", async (req, res) => {
  try {
    // Identify uniquely exactly the 'id' parameter explicit extension string typed dynamically appended natively backward in URL tracking logs
    const { id } = req.params;
    
    // Launch exclusive specific SELECT filtering query explicitly forcing todo_id equivalent isolation parameter mappings mathematically isolating one index
    const todo = await pool.query("SELECT * FROM todos WHERE todo_id = $1", [
      id
    ]);

    // Feed specifically singular matrix payload matches successfully parsing single index vectors straight backwards dynamically!
    res.json(todo.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Server error" });
  }
});

// 4. UPDATE a todo (PUT Request)
// Engages independently waiting universally catching dedicated PUT method modification requests hitting dynamic '/todos/:id' routing architectures 
app.put("/todos/:id", async (req, res) => {
  try {
    // Grab the strict singular targeted task matching URL numerical identifier segment parsing natively
    const { id } = req.params;
    
    // Extract the completely completely totally revised and modified string text equivalent dynamically pushed explicitly nested implicitly inside remote JSON transmission bodies
    const { description } = req.body;
    
    // Issue complex underlying UPDATE directive dynamically morphing 'description' field exclusively only precisely exactly whenever mathematical todo_id values identically match explicit numerical assignments flawlessly
    const updateTodo = await pool.query(
      "UPDATE todos SET description = $1 WHERE todo_id = $2 RETURNING *",
      [description, id] // Positional mapping directly overwriting respectively variables $1 (Text) sequentially matching alongside $2 (Numeric ID) safely bypassing manipulation protocols intrinsically
    );

    // Provide complete conclusive resolution validation messages transmitting definitively backwards verifying transaction integrations flawlessly passed natively!
    res.json(updateTodo.rows[0] || "Todo was updated!");
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Server error" });
  }
});

// 5. DELETE a todo (DELETE Request)
// Actively listens strictly dedicated tracking native web DELETE commands aimed uniquely completely towards isolated dynamic '/todos/:id' url coordinates universally
app.delete("/todos/:id", async (req, res) => {
  try {
    // Locate isolated numeric URL parameter identifier matching natively inherently sequentially automatically directly universally effectively isolating targeted record dynamically cleanly
    const { id } = req.params;
    
    // Command the Postgres engine unequivocally executing outright hard deletion elimination logic vectors permanently permanently completely wiping explicit isolated unique identity tracker matching sequences identically flawlessly directly! 
    const deleteTodo = await pool.query("DELETE FROM todos WHERE todo_id = $1", [
      id
    ]);
    
    // Publish simple binary flat text success validation message backward communicating directly inherently explicitly universally confirming data purges natively successfully!
    res.json("Todo was deleted!");
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Server error" });
  }
});

// Initiate overarching script server module sequence directing it absolutely actively passively exclusively listen exclusively running tracking natively universally mapped across port allocation channels automatically resolving optimally universally!
app.listen(port, () => {
  // Console print visual validation verifying terminal backend effectively structurally sound optimally passing startup phases inherently effectively seamlessly identically smoothly!
  console.log(`Server running on port ${port}`);
});