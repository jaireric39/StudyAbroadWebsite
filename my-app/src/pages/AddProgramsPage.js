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
        fetch('/api/programs', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(inputs),
        })
        .then(response => response.json())
        .then(data => {
            console.log(data);
            window.location.href = '/programs';
        })
        .catch(error => console.error('Error:', error));
        window.location.href='/programs'
    }

    return (
        <div>
            <NavBar />
            <div className="container mt-4">
                <h2>Add New Program</h2>
                <form onSubmit={handleSubmit} className="mt-3">
                    <div className="form-group">
                        <label htmlFor="pname">Program Name:</label>
                        <input type="text" className="form-control" id="pname" name="pname" value={inputs.pname || ""} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <label htmlFor="country">Country:</label>
                        <input type="text" className="form-control" id="country" name="country" value={inputs.country || ""} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <label htmlFor="sdate">Start Date:</label>
                        <input type="date" className="form-control" id="sdate" name="sdate" value={inputs.sdate || ""} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <label htmlFor="edate">End Date:</label>
                        <input type="date" className="form-control" id="edate" name="edate" value={inputs.edate || ""} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <label htmlFor="term">Term:</label>
                        <input type="text" className="form-control" id="term" name="term" value={inputs.term || ""} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <label htmlFor="price">Estimated Price:</label>
                        <input type="number" className="form-control" id="price" name="price" value={inputs.price || ""} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <label htmlFor="gpa">Minimum GPA:</label>
                        <input type="number" step="0.01" className="form-control" id="gpa" name="gpa" value={inputs.gpa || ""} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <label htmlFor="class">Class Standing:</label>
                        <input type="text" className="form-control" id="class" name="class" value={inputs.class || ""} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <label htmlFor="housing">Housing Type:</label>
                        <input type="text" className="form-control" id="housing" name="housing" value={inputs.housing || ""} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <label htmlFor="university">University:</label>
                        <input type="text" className="form-control" id="university" name="university" value={inputs.university || ""} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <label htmlFor="dept">Department:</label>
                        <input type="text" className="form-control" id="dept" name="dept" value={inputs.dept || ""} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <label htmlFor="deadline">Deadline:</label>
                        <input type="date" className="form-control" id="deadline" name="deadline" value={inputs.deadline || ""} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <button type="submit" className="btn btn-primary">Submit</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default MyForm;