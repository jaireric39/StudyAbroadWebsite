import React, { useState } from 'react';
import NavBar from '../components/NavBar';

function MyForm({ blogId }) {
    const [inputs, setInputs] = useState({});

    const handleChange = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setInputs(values => ({...values, [name]: value}));
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        fetch(`/api/comments/${blogId}`, {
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
            <label>Date:</label>
            <input type="text" name="datetime" value={inputs.datetime || ""} onChange={handleChange} />
            <br></br>
            <label>Comment:</label>
            <input type="text" name="commentcontent" value={inputs.commentcontent || ""} onChange={handleChange} />
            <br></br>  
            <input type="submit" />
            </form>
        </div>
      );
}

export default MyForm;