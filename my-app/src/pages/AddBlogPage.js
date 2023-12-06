import React, { useState } from 'react';
import NavBar from '../components/NavBar';

function MyForm() {
    const [inputs, setInputs] = useState({});

    const handleChange = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setInputs(values => ({...values, [name]: value}));
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        fetch('/api/blogs', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(inputs),
        })
        .then(response => response.json())
        .then(data => console.log(data))
        .catch(error => console.error('Error:', error));
        window.location.href='/blog'
    }

    return (
        <div>
            <NavBar></NavBar>
            <br></br>
            <form onSubmit={handleSubmit}>
            <label>Title:</label>
            <input type="text" name="title" value={inputs.title || ""} onChange={handleChange} />
            <br></br>
            <label>Interest Area:</label>
            <input type="text" name="interest" value={inputs.interest || ""} onChange={handleChange} />
            <br></br>  
            <label>Country:</label>
            <input type="text" name="country" value={inputs.country || ""} onChange={handleChange} />
            <br></br> 
            <label>Date:</label>
            <input type="text" name="date" value={inputs.date || ""} onChange={handleChange} />
            <br></br>   
            <label>Content:</label>
            <textarea type="text" name="content" value={inputs.content || ""} onChange={handleChange} />
            <br></br>  
            <input type="submit" />
            </form>
        </div>
      );
}

export default MyForm;