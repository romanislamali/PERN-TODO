// Bring in React and the 'useState' hook to track memory
import React, { useState } from "react";

// Declare our EditTodo component. We use `{ todo }` to grab the specific task properties passed down into us from ListTodos.jsx.
const EditTodo = ({ todo }) => {
  // Create a tracking variable for what the user is typing in the Edit popup box. It defaults to the original task text from the database.
  const [description, setDescription] = useState(todo.description);
  
  // Create a true/false switch to keep track of whether the popup Modal is currently visible (isOpen) or not. It starts False.
  const [isOpen, setIsOpen] = useState(false);

  // This function runs when the user clicks 'Save'
  const updateDescription = async e => {
    e.preventDefault(); // Stop page reloads
    try {
      // Pack the modified text into a Javascript Object
      const body = { description };
      
      // Fire an HTTP PUT request targeting the exact id of this specific task to modify it in the Backend
      const response = await fetch(`http://localhost:5000/todos/${todo.todo_id}`, {
        method: "PUT", // Tell the backend that this is an Update action
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body) // Convert the payload to raw JSON
      });
      
      // Upon completion, refresh the page to naturally show the newly modified data
      window.location.reload();
    } catch (err) {
      console.error(err.message);
    }
  };

  // If the popup is currently hidden (isOpen is false), just render a small 'Edit' button on the screen instead.
  if (!isOpen) {
    // When the button is clicked, we change 'isOpen' to True, triggering the Modal popup!
    return <button className="btn btn-warning" onClick={() => setIsOpen(true)}>Edit</button>;
  }

  // If 'isOpen' is true, we bypass the small button entirely and draw the large floating Pop-up window!
  return (
    // Visual dark overlay to darken the screen's background behind the popup
    <div className="modal-overlay">
      {/* The main white popup container box */}
      <div className="modal">
        {/* The top header housing the title and the closing 'X' button */}
        <div className="modal-header">
          <h4 className="modal-title">Edit Todo</h4>
          
          {/* Clicking 'X' changes isOpen back to False, hiding the pop-up */}
          <button type="button" className="close" onClick={() => setIsOpen(false)}>
            &times; 
          </button>
        </div>

        {/* The middle section containing the active text input box */}
        <div className="modal-body">
          <input
            type="text"
            className="todo-input"
            value={description} // The box displays our tracking variable
            onChange={e => setDescription(e.target.value)} // Any typed keys update the tracking variable natively
          />
        </div>

        {/* The bottom section containing confirmation and cancellation buttons */}
        <div className="modal-footer">
          {/* Clicks here trigger the database update function we defined above */}
          <button
            type="button"
            className="btn btn-warning"
            onClick={e => updateDescription(e)} 
          >
            Save
          </button>
          
          {/* An alternative cancellation button explicitly changing setIsOpen back to false without executing anything */}
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => setIsOpen(false)}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditTodo;
