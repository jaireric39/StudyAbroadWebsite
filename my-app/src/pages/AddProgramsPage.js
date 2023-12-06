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
        .then(data => console.log(data))
        .catch(error => console.error('Error:', error));
        window.location.href='/programs'
    }

    return (
        <div>
            <NavBar />
            <br></br>
            <form onSubmit={handleSubmit}>
            <label>Program Name:</label>
            <input type="text" name="pname" value={inputs.pname || ""} onChange={handleChange} />
            <br></br>
            <label>Country:</label>
            <input type="text" name="country" value={inputs.country || ""} onChange={handleChange} />
            <br></br>  
            <label>Start Date:</label>
            <input type="text" name="sdate" value={inputs.sdate || ""} onChange={handleChange} />
            <br></br>  
            <label>End Date:</label>
            <input type="text" name="edate" value={inputs.edate || ""} onChange={handleChange} />
            <br></br> 
            <label>Term:</label>
            <input type="text" name="term" value={inputs.term || ""} onChange={handleChange} />
            <br></br>   
            <label>Estimated Price:</label>
            <input type="text" name="price" value={inputs.price || ""} onChange={handleChange} />
            <br></br>  
            <label>Minimum GPA:</label>
            <input type="text" name="gpa" value={inputs.gpa || ""} onChange={handleChange} />
            <br></br>  
            <label>Class Standing:</label>
            <input type="text" name="class" value={inputs.class || ""} onChange={handleChange} />
            <br></br>  
            <label>Housing Type:</label>
            <input type="text" name="housing" value={inputs.housing || ""} onChange={handleChange} />
            <br></br>  
            <label>University:</label>
            <input type="text" name="university" value={inputs.university || ""} onChange={handleChange} />
            <br></br>  
            <label>Department:</label>
            <input type="text" name="dept" value={inputs.dept || ""} onChange={handleChange} />
            <br></br>  
            <label>Deadline:</label>
            <input type="text" name="deadline" value={inputs.deadline || ""} onChange={handleChange} />
            <br></br>  
            <input type="submit" />
            </form>
        </div>
    );
}

export default MyForm;