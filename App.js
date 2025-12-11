import React, { useState } from 'react';
import './App.css';
import NoteForm from './NoteForm'; // Make sure this file exists
import ItemCard from './ItemCard'; // Make sure this file exists

function App() {
  // Main state to hold all the notes
  const [notes, setNotes] = useState([]);
  const [message, setMessage] = useState(''); // For success/error messages

  // 1. Function to Add a new Item (Passed to NoteForm)
  const handleAddNote = (newNote) => {
    // Add a unique ID and the new note data to the list
    setNotes(prevNotes => [
      ...prevNotes,
      { id: Date.now(), ...newNote }
    ]);
    
    // Show temporary success message
    setMessage('Note successfully added!');
    setTimeout(() => setMessage(''), 3000); // Clear message after 3 seconds
  };

  // 2. Function to Delete a specific Item
  const handleDeleteItem = (idToDelete) => {
    setNotes(prevNotes => 
      prevNotes.filter(note => note.id !== idToDelete)
    );
    setMessage('Note deleted!');
    setTimeout(() => setMessage(''), 3000);
  };

  // 3. Function to Clear All Items
  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all notes?')) {
      setNotes([]);
      setMessage('All notes cleared!');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  return (
    <div className="container">
      <h1>⭐ Notes App Dynamic List</h1>
      
      {/* --- Message Display --- */}
      {message && <p className="message">{message}</p>}

      {/* 1. Form Task */}
      <NoteForm onAddNote={handleAddNote} /> 
      
      <hr />
      
      {/* 2. List Task */}
      <h2>📝 Your Notes ({notes.length})</h2>
      
      {/* Clear All Button */}
      <button 
        onClick={handleClearAll} 
        disabled={notes.length === 0}
        className="clear-all-btn"
      >
        Clear All
      </button>

      {/* Display the List */}
      <div className="notes-list">
        {notes.length === 0 ? (
          <p>No notes added yet. Use the form above!</p>
        ) : (
          notes.map(note => (
            <ItemCard 
              key={note.id} // Essential for performance
              item={note} 
              onDelete={handleDeleteItem} 
            />
          ))
        )}
      </div>
    </div>
  );
}

export default App;