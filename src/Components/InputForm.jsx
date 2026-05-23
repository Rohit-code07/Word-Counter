import React, { useState } from 'react';


const InputForm = () => {

 const [text, setText] = useState('');

  // Character count
  const characterCount = text.length;

  // Word count
  const wordCount = text.trim() === ''
    ? 0
    : text.trim().split(/\s+/).length;

  // Clear all
  const handleClear = () => {
    setText('');
  };
  return (
    <>
    <div className='container'>
        <textarea 
        className="box"
        placeholder="Type and Paste your text"
         value={text}
          onChange={(e) => setText(e.target.value)}
      ></textarea>
    </div>
    <div className='btn'>
        <button  onClick={handleClear}>clear all</button>
    </div>
     <div className='counter'>
        <button id='character'>Character : {characterCount}</button>
  
        <button id='word'>Word : {wordCount}</button>
    </div>
    </>
  )
}

export default InputForm
