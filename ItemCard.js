import React from 'react';

function ItemCard({ item, onDelete }) {
  // ItemCard receives the 'item' object (note details) and the 'onDelete' function

  return (
    <div className="item-card">
      <div className="item-details">
        <h4>{item.title}</h4>
        <p><strong>Category:</strong> {item.category}</p>
        
        {/* Display the main content field (Note) */}
        <p className="note-content">
          <strong>Note:</strong> {item.note}
        </p>
      </div>
      
      {/* Delete Button */}
      <button 
        onClick={() => onDelete(item.id)} // Pass the unique ID back to the parent component
        className="delete-btn"
      >
        Delete Note
      </button>
    </div>
  );
}

export default ItemCard;