import React from 'react';
import { useState } from 'react';

const Todo = () => {
    const [value, setValue] = useState('');
    const [data, setData] = useState([]);

    const handleAdd = () => {
        const trimmed = value.trim();
        if (!trimmed) return; // don't add empty
        setData(prev => [...prev, trimmed]);
        setValue("");
      };

    
  const handleEdit = (index) => {
    const current = data[index];
    const newVal = prompt("Enter new value", current);
    // If user presses Cancel → newVal is null
    if (newVal === null) return;
    const trimmed = newVal.trim();
    if (!trimmed) return; // don't replace with empty
    setData(prev => prev.map((item, i) => (i === index ? trimmed : item)));
  };

  const handleDelete = (i) =>{
    setData(prev=>prev.filter((item, i)=>i!==i))
  }

    // console.log(data, 'dta')
    return (
        <div>
            <div>
                <input type='text' value={value} onChange={(e) => setValue(e.target.value)} placeholder='Enter value' /><span onClick={handleAdd}>Add</span>
            </div>
            <div>
                {data.map((item, i) => {
                    return (
                        <div key={i}>
                            <p>{item}</p><span onClick={()=>handleEdit(i)}>edit</span><span onClick={()=>handleDelete(i)}>Delete</span>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default Todo;