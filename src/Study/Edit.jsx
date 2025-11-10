
import React, { useState } from 'react';

function Edit() {


    const [text, setText] = useState('Click me to edit');
    const [isEditing, setIsEditing] = useState(false);
  
    const handleClick = () => {
      setIsEditing(true);
    };
  
    const handleBlur = () => {
      setIsEditing(false);
    };
  
    const handleChange = (event) => {
      setText(event.target.value);
    };

  return (
    <div>

<div onClick={handleClick}>
      {isEditing ? (
        <input
          type="text"
          value={text}
          onChange={handleChange}
          onBlur={handleBlur}
          autoFocus
        />
      ) : (
        <span>{text}</span>
      )}
    </div>
        
        
     <h1>Edit</h1>   
        
        
        
        </div>
  )
}

export default Edit