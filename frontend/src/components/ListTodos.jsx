// Import React along with two hooks: useEffect (runs logic on load) and useState (holds dynamic variables)
import React, { useEffect, useState } from "react";

// Import the sub-component used for editing individual tasks
import EditTodo from "./EditTodo";

const ListTodos = () => {
  // Initialize a state variable 'todos' to store an array of our database rows. It starts empty [].
  const [todos, setTodos] = useState([]);

  // Create an asynchronous function targeted to delete a specific task by its ID
  const deleteTodo = async id => {
    try {
      // Send a silent HTTP DELETE request to the backend, pointing at specifically the ID we want gone
      const deleteTodo = await fetch(`http://localhost:5000/todos/${id}`, {
        method: "DELETE" // Specify this is a deletion operation
      });
      
      // Automatically update our 'todos' array visually to remove the deleted item without reloading the whole page!
      setTodos(todos.filter(todo => todo.todo_id !== id));
    } catch (err) {
      console.error(err.message);
    }
  };

  // Create an asynchronous function to reach out to the backend and fetch all current tasks
  const getTodos = async () => {
    try {
      // Fire a standard GET network request to our backend
      const response = await fetch("http://localhost:5000/todos");
      
      // Unpack the downloaded response into a usable Javascript Array
      const jsonData = await response.json();
      
      // Store that array permanently into our 'todos' state variable so the screen can draw the table
      setTodos(jsonData);
    } catch (err) {
      console.error(err.message);
    }
  };

  // 'useEffect' is a special React hook. Placing an empty array [] at the end means: "Run this block of logic exactly ONCE when the website first loads."
  useEffect(() => {
    // Immediately fetch all the tasks from the backend right as the page starts drawing
    getTodos();
  }, []);

  // Return the visual design Structure mapping the tasks out
  return (
    <div className="list-container">
      <table className="todo-table">
        {/* 'thead' defines static column titles at the very top of the table */}
        <thead>
          <tr>
            <th>Description</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>
        
        {/* 'tbody' is where we dynamically drop in the actual task rows */}
        <tbody>
          
          {/* We take our 'todos' array, and use .map() to loop through it, drawing a table row `<tr>` for every single task in existence! */}
          {todos.map(todo => (
            <tr key={todo.todo_id}> {/* A "key" is a mandatory unique ID React needs internally to keep track of dynamic elements */}
              
              {/* Insert the text description of the task directly into this table column */}
              <td>{todo.description}</td>
              
              {/* Insert our Custom 'EditTodo' component into this column. We pass it the specific "todo" data so it knows what to edit */}
              <td>
                <EditTodo todo={todo} />
              </td>
              
              {/* Insert a delete button hooked up to our deleteTodo function mapped perfectly to the task's ID */}
              <td>
                <button
                  className="btn btn-danger"
                  onClick={() => deleteTodo(todo.todo_id)} 
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ListTodos;
