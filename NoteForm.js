import React, { useState } from 'react';

function NoteForm({ onAddNote }) {
  // State for the form inputs (Title, Category, Note)
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    note: '' // This is the dynamic field for the Notes App
  });
  const [error, setError] = useState(''); // State for validation errors

  const handleChange = (e) => {
    // Update the corresponding field in the formData state
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(''); // Clear error message when the user starts typing
  };

  const validateForm = () => {
    // Check if any of the required fields are empty
    if (!formData.title.trim() || !formData.category.trim() || !formData.note.trim()) {
      setError('Please fill in all the required fields (Title, Category, Note).');
      return false;
    }
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent the default browser form submission

    if (!validateForm()) {
      return; // Stop execution if validation fails
    }
    
    // 1. Send the clean data up to the parent App component
    onAddNote(formData);

    // 2. Clear the form inputs after successful submission
    setFormData({
      title: '',
      category: '',
      note: ''
    });

    // Note: The success message is handled in App.js
  };

  return (
    <div className="form-container">
      <h3>Add New Note</h3>
      
      {/* Display error message if present */}
      {error && <p style={{ color: 'red', fontWeight: 'bold' }}>{error}</p>}
      
      <form onSubmit={handleSubmit}>
        
        {/* Title Input */}
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Note Title (e.g., Meeting Agenda)"
          required
        />

        {/* Category Input */}
        <input
          type="text"
          name="category"
          value={formData.category}
          onChange={handleChange}
          placeholder="Category (e.g., Work, Personal, Idea)"
          required
        />

        {/* Note/Description Input (using textarea for long notes) */}
        <textarea
          name="note"
          value={formData.note}
          onChange={handleChange}
          placeholder="Write your note content here..."
          rows="4"
          required
        />
        
        {/* Submit Button */}
        <button type="submit">Submit Note</button>
      </form>
    </div>
  );
}

export default NoteForm;