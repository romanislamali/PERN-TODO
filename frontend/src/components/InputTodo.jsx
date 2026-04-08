// Import React and the 'useState' Hook which allows us to save dynamic variables (like what the user types)
import React, { useState } from "react";

const InputTodo = () => {
  // Create a tracking variable 'description'. It starts as an empty string "".
  // 'setDescription' is the specific function we call to change the value of 'description'.
  const [description, setDescription] = useState("");

  // This function runs when the user clicks the "Add" button
  const onSubmitForm = async e => {
    // Prevent the default browser behavior of refreshing the entire page when a form submits
    e.preventDefault();
    
    // If the input box is empty, stop and do nothing to prevent blank tasks
    if (!description.trim()) return;
    
    try {
      // Create a Javascript object containing the task you typed
      const body = { description };
      
      // Send a POST request (to create data) to our backend server URL
      const response = await fetch("http://localhost:5000/todos", {
        method: "POST", // Specify the action type
        headers: { "Content-Type": "application/json" }, // Tell the backend we are sending JSON data
        body: JSON.stringify(body) // Convert our Javascript object into raw JSON format
      });
      
      // Once the backend responds successfully, refresh the browser to show the new task in the list below
      window.location.reload();
    } catch (err) {
      // Print any connection errors to the browser console
      console.error(err.message);
    }
  };

  return (
    // 'onSubmit' links hitting the Enter key or clicking the button to the function above
    <form className="input-form" onSubmit={onSubmitForm}>
      
      {/* The physical text box on screen */}
      <input
        type="text"
        className="todo-input"
        value={description} // Force the text box to always display whatever is in our React variable
        placeholder="Add a new task..."
        // Every time a user types a letter, instantly update the 'description' variable to match it
        onChange={e => setDescription(e.target.value)} 
      />
      
      {/* The submission button */}
      <button className="btn btn-primary">Add</button>
    </form>
  );
};

export default InputTodo;
