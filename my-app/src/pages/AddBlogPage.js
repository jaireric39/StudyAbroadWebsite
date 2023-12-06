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
        window.location.href = '/blog';
    }

    return (
        <div>
            <NavBar />
            <div className="container mt-4">
                <h2>Add Blog Post</h2>
                <form onSubmit={handleSubmit} className="mt-3">
                    <div className="form-group">
                        <label htmlFor="title">Title:</label>
                        <input type="text" className="form-control" id="title" name="title" value={inputs.title || ""} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <label htmlFor="interest">Interest Area:</label>
                        <input type="text" className="form-control" id="interest" name="interest" value={inputs.interest || ""} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <label htmlFor="country">Country:</label>
                        <input type="text" className="form-control" id="country" name="country" value={inputs.country || ""} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <label htmlFor="date">Date:</label>
                        <input type="date" className="form-control" id="date" name="date" value={inputs.date || ""} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <label htmlFor="content">Content:</label>
                        <textarea className="form-control" id="content" name="content" value={inputs.content || ""} onChange={handleChange}></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary">Submit</button>
                </form>
            </div>
        </div>
    );
}

export default MyForm;
